import React, { useState, useEffect, useRef, useContext } from "react";
import "../styles/globals.css";
import Popup from "reactjs-popup";
import EmailBuilderSidebar from "../components/email-builder/EmailBuilderSideBar";
import { AiFillDelete, AiOutlineFullscreen } from "react-icons/ai";
import { RiFullscreenFill } from "react-icons/ri";

import { MdOutlineDragIndicator } from "react-icons/md";

import { IoReloadCircle } from "react-icons/io5";
import { FaFileDownload, FaArrowAltCircleUp, FaHeading } from "react-icons/fa";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { StyleContext } from "../contexts/EmailBuilder/StyleContext";

const EmailBuilder = () => {
  const {
    renderTabContent,
    selectedComponentId,
    componentTypes,
    findComponentById,
    setSelectedComponentId,
    setSelectedComponentType,
    setSidebarStyle,
    activeTab,
    setActiveTab,
    components,
    setComponents,
    updateHtmlContent,
    exportedHtml,
    iframeRef,
  } = useContext(StyleContext);

  const [isFullscreenPopupOpen, setIsFullscreenPopupOpen] = useState(false);

  const iframeRef2 = useRef(null);

  useEffect(() => {
    const handleHeight = () => {
      const textareas = document.querySelectorAll("textarea");
      textareas.forEach((textarea) => {
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
      });
    };
    handleHeight();
  }, [exportedHtml]);

  const handleFullscreenClick = () => {
    setIsFullscreenPopupOpen(true);
  };

  const removeComponent = (id) => {
    const removeComponentById = (components, id) => {
      return components.components
        .filter((component) => component.id !== id)
        .map((component) => ({
          ...component,
          components: removeComponentById(component, id),
        }));
    };

    const newComponents = {
      ...components,
      components: removeComponentById(components, id),
    };

    setComponents(newComponents);
    updateHtmlContent(newComponents);
    setSelectedComponentId(null);
  };

  const updateComponent = (id, content) => {
    const newComponents = { ...components };
    const component = findComponentById(newComponents, id);
    if (component) {
      component.content = content;
      setComponents(newComponents);
      updateHtmlContent(newComponents);
    }
  };

  useEffect(() => {
    if (selectedComponentId !== null) {
      const selectedComponent = findComponentById(
        components,
        selectedComponentId
      );
      if (selectedComponent) {
        setSidebarStyle(selectedComponent.style || {});
      }
    }
  }, [selectedComponentId, components]);

  const handleFileChange = (id, file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      updateComponent(id, event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const downloadHtmlFile = () => {
    const blob = new Blob([exportedHtml], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "email-template.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (iframeRef.current) {
      const iframeDocument = iframeRef.current.contentDocument;
      if (iframeDocument) {
        const contentDiv = iframeDocument.querySelector("#content");

        const findNestedNode = (id, rootNode) => {
          if (!rootNode) return null;
          if (rootNode.id === id) return rootNode;
          for (let child of rootNode.children) {
            const result = findNestedNode(id, child);
            if (result) return result;
          }
          return null;
        };

        const removeHighlightClass = (node) => {
          if (node) {
            node.classList.remove("highlight");
            Array.from(node.children).forEach((child) =>
              removeHighlightClass(child)
            );
          }
        };

        removeHighlightClass(contentDiv);

        if (selectedComponentId !== null) {
          const selectedNode = findNestedNode(selectedComponentId, contentDiv);
          if (selectedNode) {
            selectedNode.classList.add("highlight");
          }
        }
      }
    }
  }, [selectedComponentId]);

  const handleOnDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const reorder = (list, startIndex, endIndex) => {
      const result = Array.from(list);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    };

    const reorderNestedComponents = (components, sourceId, destinationId) => {
      if (components.id === sourceId) {
        components.components = reorder(
          components.components,
          source.index,
          destination.index
        );
      } else {
        components.components.forEach((component) => {
          reorderNestedComponents(component, sourceId, destinationId);
        });
      }
    };

    const newComponents = { ...components };
    reorderNestedComponents(
      newComponents,
      source.droppableId,
      destination.droppableId
    );
    setComponents(newComponents);
    updateHtmlContent(newComponents);
  };

  const renderComponent = (component, path) => {
    return (
      <Draggable
        key={component.id}
        draggableId={component.id}
        index={path[path.length - 1]}
      >
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={`component flex flex-col ${
              component.type.toLowerCase() === "container"
                ? "bg-allotrix-std border-2 border-allotrix-bg w-auto"
                : "bg-[#18191b]"
            }  rounded-sm p-4 gap-2`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedComponentId(component.id);
              setSelectedComponentType(component.type);
              setSidebarStyle(component.style);
            }}
          >
            <label className="flex justify-between gap-2">
              {component.type} <MdOutlineDragIndicator />
            </label>
            {component.type === componentTypes.IMAGE ||
            component.type === componentTypes.AVATAR ? (
              <input
                className="text-[black] pl-2 pr-2"
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleFileChange(component.id, e.target.files[0])
                }
              />
            ) : component.type === componentTypes.DIVIDER ? (
              <span>Divider</span>
            ) : component.type === componentTypes.SPACER ? (
              <textarea
                className="text-[black] pl-2 pr-2 rounded-md"
                placeholder="Height (e.g., 20px)"
                value={component.content}
                onChange={(e) => updateComponent(component.id, e.target.value)}
              />
            ) : component.type === componentTypes.CONTAINER ? (
              <Droppable droppableId={component.id} type={component.id}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="container"
                    style={component.style}
                  >
                    {component.components.map((childComponent, childIndex) =>
                      renderComponent(childComponent, [...path, childIndex])
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            ) : (
              <textarea
                className="text-[black] pl-2 pr-2 rounded-md"
                value={component.content}
                onChange={(e) => updateComponent(component.id, e.target.value)}
              />
            )}
            <button
              className={`flex items-center justify-center gap-2 ${
                component.type.toLowerCase() === "container"
                  ? "bg-[#18191b]"
                  : "bg-allotrix-std"
              } p-2 rounded-md`}
              onClick={() => removeComponent(component.id)}
            >
              Delete Component
              <AiFillDelete />
            </button>
          </div>
        )}
      </Draggable>
    );
  };

  return (
    <main className="bg-allotrix-setup font-allotrix-font min-h-[100vh] md:h-[100%] w-full text-[white] overflow-y-scroll">
      <section className="pt-20 pb-8 w-full md:h-full md:px-2 px-3 flex gap-2 ">
        <EmailBuilderSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          renderTabContent={renderTabContent}
        />
        <DragDropContext onDragEnd={handleOnDragEnd}>
          <Droppable droppableId={components.id} type="COMPONENT">
            {(provided) => (
              <div
                className="builder overflow-x-auto"
                {...provided.droppableProps}
                ref={provided.innerRef}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedComponentId(null);
                }}
              >
                {components.components.map((component, index) =>
                  renderComponent(component, [index])
                )}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
        <div
          className="preview flex flex-col gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between p-2 bg-[#18191b] ">
            <h3 className="p-2 text-[white]">Preview</h3>
            <button
              className="p-2 text-allotrix-std"
              onClick={handleFullscreenClick}
            >
              <RiFullscreenFill />
            </button>
          </div>
          <iframe
            ref={iframeRef}
            title="Email Preview"
            style={{
              width: "100%",
              height: "600px",
              border: "1px solid black",
            }}
          />
          <button className="bg-allotrix-std p-2 flex items-center gap-2 rounded-md">
            <FaArrowAltCircleUp />
            Set as Allotment Email
          </button>
          <button className="bg-[#18191b] p-2 flex items-center gap-2 rounded-md">
            <IoReloadCircle />
            Set as Re-Allotment Email
          </button>
          <button
            className="bg-[#18191b] p-2 flex items-center gap-2 rounded-md"
            onClick={downloadHtmlFile}
          >
            <FaFileDownload />
            Download Template
          </button>
        </div>
      </section>
      <Popup
      contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}}
        open={isFullscreenPopupOpen}
        onClose={() => setIsFullscreenPopupOpen(false)}
        modal
        nested
      >
        <div className="modal-content bg-[#232323] text-[white] p-4 rounded-lg w-[80vw]">
          <h2 className="text-center font-bold text-2xl my-3">
            Fullscreen Preview
          </h2>
          <iframe
            ref={iframeRef2}
            title="Email Fullscreen Preview"
            srcDoc={exportedHtml}
            style={{
              width: "100%",
              height: "80vh",
              border: "1px solid black",
            }}
          />
          <button
            className="bg-allotrix-std py-2 px-4 rounded-md mt-4"
            onClick={() => setIsFullscreenPopupOpen(false)}
          >
            Close
          </button>
        </div>
      </Popup>
    </main>
  );
};

export default EmailBuilder;
