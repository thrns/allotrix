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
