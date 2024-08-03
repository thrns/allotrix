import React, { useState, useEffect, useRef } from "react";
import "../styles/globals.css";
import Popup from 'reactjs-popup';
import EmailBuilderSidebar from "../components/email-builder/EmailBuilderSideBar";
import {
  AiFillDelete, AiOutlineFullscreen, AiOutlineUser, AiOutlinePicture
} from "react-icons/ai";
import {
  FaHeading, FaArrowLeft, FaBorderStyle, FaFont, FaTextHeight, FaAlignLeft, FaPalette, FaArrowsAltH, FaArrowsAltV, FaExpandArrowsAlt, FaRulerHorizontal, FaRulerVertical
} from "react-icons/fa";
import { LuHeading } from "react-icons/lu";
import { CiText } from "react-icons/ci";
import {
  MdOutlineSmartButton, MdHtml, MdOutlineSpaceBar, MdOutlineDragIndicator
} from "react-icons/md";
import { RxDividerHorizontal } from "react-icons/rx";
import { IoReloadCircle } from "react-icons/io5";
import { GoContainer } from "react-icons/go";
import { FaFileDownload, FaArrowAltCircleUp, FaFill } from "react-icons/fa";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const componentTypes = {
  CONTAINER: "Container",
  HEADING: "Heading",
  SUBHEADING: "Subheading",
  TEXT: "Text",
  BUTTON: "Button",
  IMAGE: "Image",
  AVATAR: "Avatar",
  DIVIDER: "Divider",
  SPACER: "Spacer",
  HTML: "Html",
  BODY: "Body",
};

const componentsArray = [
  { name: 'Container', icon: <GoContainer className="text-2xl" />, type: componentTypes.CONTAINER },
  { name: 'Heading', icon: <FaHeading className="text-2xl" />, type: componentTypes.HEADING },
  { name: 'Subheading', icon: <LuHeading className="text-2xl" />, type: componentTypes.SUBHEADING },
  { name: 'Text', icon: <CiText className="text-2xl" />, type: componentTypes.TEXT },
  { name: 'Button', icon: <MdOutlineSmartButton className="text-2xl" />, type: componentTypes.BUTTON },
  { name: 'Image', icon: <AiOutlinePicture className="text-2xl" />, type: componentTypes.IMAGE },
  { name: 'Avatar', icon: <AiOutlineUser className="text-2xl" />, type: componentTypes.AVATAR },
  { name: 'Divider', icon: <RxDividerHorizontal className="text-2xl" />, type: componentTypes.DIVIDER },
  { name: 'Spacer', icon: <MdOutlineSpaceBar className="text-2xl" />, type: componentTypes.SPACER },
  { name: 'HTML', icon: <MdHtml className="text-2xl" />, type: componentTypes.HTML },
  { name: 'Edit Base', icon: <FaFill className="text-2xl" />, type: componentTypes.BODY }
];

const generateUniqueId = () => `_${Math.random().toString(36).substr(2, 9)}`;

const initialContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Preview</title>
    <style>
      .highlight {
        border: 2px dashed red;
        background-color: rgba(255, 0, 0, 0.1);
      }
    </style>
</head>
<body>
    <div id="content"></div>
</body>
</html>
`;

const initialComponents = {
  id: generateUniqueId(),
  type: componentTypes.BODY,
  style: {},
  components: [],
};

const EmailBuilder = () => {
  const [isFullscreenPopupOpen, setIsFullscreenPopupOpen] = useState(false);
  const iframeRef2 = useRef(null);
  const handleFullscreenClick = () => {
    setIsFullscreenPopupOpen(true);
  };
  const [components, setComponents] = useState(initialComponents);
  const [bodyStyle, setBodyStyle] = useState({});
  const [sidebarStyle, setSidebarStyle] = useState({});
  const [selectedComponentId, setSelectedComponentId] = useState(null);
  const [selectedComponentType, setSelectedComponentType] = useState(null);
  const [exportedHtml, setExportedHtml] = useState("");
  const [activeTab, setActiveTab] = useState("components");
  const iframeRef = useRef(null);
  const [selectedDisplay, setSelectedDisplay] = useState("");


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

  const addComponent = (type) => {
    if (type === componentTypes.BODY) {
      setSelectedComponentType(type);
      setActiveTab("style");
      return;
    }
    
    const newComponent = {
      id: generateUniqueId(),
      type,
      content: "",
      style: {},
      href: "",
      components: [],
    };

    if (
      selectedComponentType === componentTypes.CONTAINER &&
      selectedComponentId !== null
    ) {
      addChildComponent(selectedComponentId, type);
    } else {
      setComponents({
        ...components,
        components: [...components.components, newComponent],
      });
    }
  };

  const findComponentById = (components, id) => {
    if (components.id === id) {
      return components;
    }
    for (const child of components.components) {
      const found = findComponentById(child, id);
      if (found) return found;
    }
    return null;
  };

  const addChildComponent = (parentId, type) => {
    const newComponents = { ...components };
    const newChild = {
      id: generateUniqueId(),
      type,
      style: {},
      content: "",
      components: [],
    };
    const parentComponent = findComponentById(newComponents, parentId);
    if (parentComponent) {
      parentComponent.components.push(newChild);
      setComponents(newComponents);
      updateHtmlContent(newComponents);
    }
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
      const selectedComponent = findComponentById(components, selectedComponentId);
      if (selectedComponent) {
        setSidebarStyle(selectedComponent.style || {});
      }
    }
  }, [selectedComponentId, components]);

  const handleSidebarStyleChange = (newStyle) => {
    setSidebarStyle({ ...sidebarStyle, ...newStyle });
    if (selectedComponentId !== null) {
      const newComponents = { ...components };
      const component = findComponentById(newComponents, selectedComponentId);
      if (component) {
        component.style = { ...component.style, ...newStyle };
        setComponents(newComponents);
        updateHtmlContent(newComponents);
      }
    }else {
      setBodyStyle({ ...bodyStyle, ...newStyle });
      updateHtmlContent(components, { ...bodyStyle, ...newStyle });
    }
  };

  const handleFileChange = (id, file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      updateComponent(id, event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const updateHtmlContent = (components, bodyStyleUpdate = bodyStyle) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(initialContent, "text/html");
    const contentDiv = doc.querySelector("#content");

    Object.assign(doc.body.style, bodyStyleUpdate);

    const createElement = (component, doc) => {
      let element;
      switch (component.type) {
        case componentTypes.CONTAINER:
          element = doc.createElement("div");
          element.id = component.id;
          break;
        case componentTypes.HEADING:
          element = doc.createElement("h1");
          element.id = component.id;
          element.textContent = component.content;
          break;
        case componentTypes.SUBHEADING:
          element = doc.createElement("h2");
          element.id = component.id;
          element.textContent = component.content;
          break;
        case componentTypes.TEXT:
          element = doc.createElement("p");
          element.id = component.id;
          element.textContent = component.content;
          break;
        case componentTypes.BUTTON:
          element = doc.createElement("a");
          element.id = component.id;
          element.textContent = component.content || "Button";
          element.href = component.href;
          Object.assign(element.style, {
            display: "inline-block",
            padding: "10px 20px",
            textDecoration: "none",
            color: "white",
            backgroundColor: "blue",
            borderRadius: "5px",
          });
          break;
        case componentTypes.IMAGE:
          element = doc.createElement("a");
          element.id = component.id;
          const img = doc.createElement("img");
          img.src = component.content || "";
          img.alt = "Image";
          if (component.style.width) img.style.width = component.style.width;
          if (component.style.height) img.style.height = component.style.height;
          element.appendChild(img);
          element.href = component.href;
          break;
        case componentTypes.AVATAR:
          element = doc.createElement("a");
          element.id = component.id;
          const avatar = doc.createElement("img");
          avatar.src = component.content || "";
          avatar.alt = "Avatar";
          avatar.style.borderRadius = "50%";
          if (component.style.width) avatar.style.width = component.style.width;
          if (component.style.height) avatar.style.height = component.style.height;
          element.appendChild(avatar);
          element.href = component.href;
          break;
        case componentTypes.DIVIDER:
          element = doc.createElement("hr");
          element.id = component.id;
          break;
        case componentTypes.SPACER:
          element = doc.createElement("div");
          element.id = component.id;
          element.style.height = component.content || "20px";
          break;
        case componentTypes.HTML:
          element = doc.createElement("div");
          element.id = component.id;
          element.innerHTML = component.content;
          break;
        default:
          break;
      }
      Object.assign(element.style, component.style);
      return element;
    };

    const renderComponents = (components, parentElement) => {
      components.components.forEach((component) => {
        const element = createElement(component, doc);
        parentElement.appendChild(element);

        if (component.components && component.components.length > 0) {
          renderComponents(component, element);
        }
      });
    };

    renderComponents(components, contentDiv);

    const updatedHtml = new XMLSerializer().serializeToString(doc);
    setExportedHtml(updatedHtml);
    if (iframeRef.current) {
      iframeRef.current.srcdoc = updatedHtml;
    }
  };

  const updateComponentHref = (id, href) => {
    const updatedComponents = { ...components };
    const component = findComponentById(updatedComponents, id);
    if (component) {
      component.href = href;
      setComponents(updatedComponents);
      updateHtmlContent(updatedComponents);
    }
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

  const renderAdditionalBodyOptions = () => {
    switch (selectedDisplay) {
      case "flex":
        return (
          <>
            <label className="flex gap-2 rounded-sm">
              Flex Direction:
              <select
                className="text-[black] rounded-sm pr-2 pl-2"
                value={bodyStyle.flexDirection || 'row'}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    flexDirection: e.target.value,
                  })
                }
              >
                <option value="row">Row</option>
                <option value="column">Column</option>
                <option value="row-reverse">Row Reverse</option>
                <option value="column-reverse">Column Reverse</option>
              </select>
            </label>
            <label className="flex gap-2">
              Align Items:
              <select
                className="text-[black] pr-2 pl-2"
                value={bodyStyle.alignItems || 'stretch'}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    alignItems: e.target.value,
                  })
                }
              >
                <option value="stretch">Stretch</option>
                <option value="center">Center</option>
                <option value="flex-start">Flex Start</option>
                <option value="flex-end">Flex End</option>
                <option value="baseline">Baseline</option>
              </select>
            </label>
            <label className="flex gap-2">
              Justify Content:
              <select
                className="text-[black] pr-2 pl-2 rounded-md"
                value={bodyStyle.justifyContent || 'flex-start'}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    justifyContent: e.target.value,
                  })
                }
              >
                <option value="flex-start">Flex Start</option>
                <option value="center">Center</option>
                <option value="flex-end">Flex End</option>
                <option value="space-between">Space Between</option>
                <option value="space-around">Space Around</option>
                <option value="space-evenly">Space Evenly</option>
              </select>
            </label>
          </>
        );
      case "grid":
        return (
          <>
            <label className="flex gap-2">
              Grid Template Columns:
              <input
                className="text-[black] pr-2 pl-2 rounded-md"
                type="text"
                placeholder="e.g., 1fr 1fr"
                value={bodyStyle.gridTemplateColumns || ''}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    gridTemplateColumns: e.target.value,
                  })
                }
              />
            </label>
            <label className="flex gap-2">
              Grid Template Rows:
              <input
                className="text-[black] pr-2 pl-2 rounded-md"
                type="text"
                placeholder="e.g., auto"
                value={bodyStyle.gridTemplateRows || ''}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    gridTemplateRows: e.target.value,
                  })
                }
              />
            </label>
            <label className="flex gap-2">
              Gap:
              <input
                className="text-[black] pr-2 pl-2 rounded-md"
                type="text"
                placeholder="e.g., 10px"
                value={bodyStyle.gap || ''}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    gap: e.target.value,
                  })
                }
              />
            </label>
          </>
        );
      default:
        return null;
    }
  };

  const renderAdditionalComponentOptions = () => {
    switch (selectedDisplay) {
      case "flex":
        return (
          <>
            <label className="flex gap-2">
              Flex Direction:
              <select
                className="text-[black] pr-2 pl-2 rounded-md"
                value={sidebarStyle.flexDirection || 'row'}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    flexDirection: e.target.value,
                  })
                }
              >
                <option value="row">Row</option>
                <option value="column">Column</option>
                <option value="row-reverse">Row Reverse</option>
                <option value="column-reverse">Column Reverse</option>
              </select>
            </label>
            <label className="flex gap-2">
              Align Items:
              <select
                className="text-[black] pr-2 pl-2"
                value={sidebarStyle.alignItems || 'stretch'}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    alignItems: e.target.value,
                  })
                }
              >
                <option value="stretch">Stretch</option>
                <option value="center">Center</option>
                <option value="flex-start">Flex Start</option>
                <option value="flex-end">Flex End</option>
                <option value="baseline">Baseline</option>
              </select>
            </label>
            <label className="flex gap-2">
              Justify Content:
              <select
                className="text-[black] pr-2 pl-2 rounded-md"
                value={sidebarStyle.justifyContent || 'flex-start'}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    justifyContent: e.target.value,
                  })
                }
              >
                <option value="flex-start">Flex Start</option>
                <option value="center">Center</option>
                <option value="flex-end">Flex End</option>
                <option value="space-between">Space Between</option>
                <option value="space-around">Space Around</option>
                <option value="space-evenly">Space Evenly</option>
              </select>
            </label>
          </>
        );
      case "grid":
        return (
          <>
            <label className="flex gap-2">
              Grid Template Columns:
              <input
                type="text"
                className="text-[black] pr-2 pl-2 rounded-md"
                placeholder="e.g., 1fr 1fr"
                value={sidebarStyle.gridTemplateColumns || ''}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    gridTemplateColumns: e.target.value,
                  })
                }
              />
            </label>
            <label className="flex gap-2">
              Grid Template Rows:
              <input
                type="text"
                placeholder="e.g., auto"
                className="text-[black] pr-2 pl-2 rounded-md"
                value={sidebarStyle.gridTemplateRows || ''}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    gridTemplateRows: e.target.value,
                  })
                }
              />
            </label>
            <label className="flex gap-2">
              Gap:
              <input
                type="text"
                className="text-[black] pr-2 pl-2 rounded-md"
                placeholder="e.g., 10px"
                value={sidebarStyle.gap || ''}
                onChange={(e) =>
                  handleSidebarStyleChange({
                    gap: e.target.value,
                  })
                }
              />
            </label>
          </>
        );
      default:
        return null;
    }
  };

  const getComponentStyle = (id) => {
    const component = findComponentById(components, id);
    return component ? component.style : {};
  };

  const renderTabContent = (isHovered) => {
    let currentSidebarStyle = {};

    if (selectedComponentType === componentTypes.BODY) {
      currentSidebarStyle = bodyStyle;
    } else if (selectedComponentId !== null) {
      currentSidebarStyle = getComponentStyle(selectedComponentId);
    }

    const renderStyleOption = (label, icon, inputElement, value, isHovered) => (
      <div className={`flex items-center gap-2 p-2 rounded-md border border-[grey] w-full ${!isHovered ? 'justify-center' : ''}`}>
        <div className="text-2xl">{icon}</div>
        {isHovered && (
          <div className="flex flex-col w-full">
            <label className="text-sm text-white">{label}</label>
            <div className="flex flex-col items-start gap-2">
              {inputElement}
              {value !== undefined && <span className="text-white text-sm">{value}</span>}
            </div>
          </div>
        )}
      </div>
    );

    const isContainer = selectedComponentType === componentTypes.CONTAINER;


    switch (activeTab) {
      case 'components':
        return (
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 p-2 justify-between items-center bg-[#18191b]">
              <button
                className="p-2 rounded-md text-[white] bg-allotrix-std"
                onClick={() => setActiveTab('')}
              >
                <FaArrowLeft />
              </button>
              <h3 className={`${isHovered ? 'flex' : 'hidden'} text-[white]`}>Components</h3>
            </div>
            <div className={`grid ${isHovered ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
              {componentsArray.map((component, index) => (
                <button
                  key={index}
                  className="flex flex-col border-2 border-allotrix-bg py-6 rounded-md items-center justify-center p-2 hover:bg-allotrix-bg active:scale-95"
                  onClick={() => addComponent(component.type)}
                >
                  {component.icon}
                  <span className={isHovered ? 'inline-block' : 'hidden'}>{component.name}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 'style':
        return (
          <div className="flex flex-col gap-2" onClick={(e) => e.stopPropagation()}>
            <div className="flex gap-2 p-2 justify-between items-center bg-[#18191b]">
              <button
                className="p-2 rounded-md text-[white] bg-allotrix-std"
                onClick={() => setActiveTab('')}
              >
                <FaArrowLeft />
              </button>
              <h3 className={`${isHovered ? 'flex' : 'hidden'} text-[white]`}>Style</h3>
            </div>
            <div className="flex flex-col items-start gap-4">
              {selectedComponentType === componentTypes.BODY ? (
                <>
                  {renderStyleOption(
                    'Display',
                    <FaExpandArrowsAlt />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={bodyStyle.display || 'block'}
                      onChange={(e) => {
                        const value = e.target.value;
                        setSelectedDisplay(value);
                        handleSidebarStyleChange({ display: value });
                      }}
                    >
                      <option value="block">Block</option>
                      <option value="inline">Inline</option>
                      <option value="inline-block">Inline-Block</option>
                      <option value="flex">Flex</option>
                      <option value="grid">Grid</option>
                    </select>,
                    bodyStyle.display,
                    isHovered
                  )}
                  {renderAdditionalBodyOptions()}
                  {renderStyleOption(
                    'Background Color',
                    <FaPalette />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="color"
                      value={bodyStyle.backgroundColor || '#ffffff'}
                      onChange={(e) => handleSidebarStyleChange({ backgroundColor: e.target.value })}
                    />,
                    bodyStyle.backgroundColor,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Font Family',
                    <FaFont />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={bodyStyle.fontFamily || ''}
                      placeholder="e.g., Arial, sans-serif"
                      onChange={(e) => handleSidebarStyleChange({ fontFamily: e.target.value })}
                    />,
                    bodyStyle.fontFamily,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Font Size',
                    <FaTextHeight />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="10"
                      max="100"
                      value={parseInt(bodyStyle.fontSize) || 16}
                      onChange={(e) => handleSidebarStyleChange({ fontSize: `${e.target.value}px` })}
                    />,
                    bodyStyle.fontSize,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Color',
                    <FaPalette />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="color"
                      value={bodyStyle.color || '#000000'}
                      onChange={(e) => handleSidebarStyleChange({ color: e.target.value })}
                    />,
                    bodyStyle.color,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Margin',
                    <FaArrowsAltH />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={bodyStyle.margin || ''}
                      placeholder="e.g., 20px"
                      onChange={(e) => handleSidebarStyleChange({ margin: e.target.value })}
                    />,
                    bodyStyle.margin,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Padding',
                    <FaArrowsAltV />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="100"
                      value={parseInt(bodyStyle.padding) || 0}
                      onChange={(e) => handleSidebarStyleChange({ padding: `${e.target.value}px` })}
                    />,
                    bodyStyle.padding,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Line Height',
                    <FaRulerVertical />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="1"
                      max="3"
                      step="0.1"
                      value={parseFloat(bodyStyle.lineHeight) || 1.5}
                      onChange={(e) => handleSidebarStyleChange({ lineHeight: e.target.value })}
                    />,
                    bodyStyle.lineHeight,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Text Align',
                    <FaAlignLeft />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={bodyStyle.textAlign || 'left'}
                      onChange={(e) => handleSidebarStyleChange({ textAlign: e.target.value })}
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                      <option value="justify">Justify</option>
                    </select>,
                    bodyStyle.textAlign,
                    isHovered
                  )}
                </>
              ) : selectedComponentId !== null ? (
                <>
                  {renderStyleOption(
                    'Display',
                    <FaExpandArrowsAlt />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={sidebarStyle.display || 'block'}
                      onChange={(e) => {
                        const value = e.target.value;
                        setSelectedDisplay(value);
                        handleSidebarStyleChange({ display: value });
                      }}
                    >
                      <option value="block">Block</option>
                      <option value="inline">Inline</option>
                      <option value="inline-block">Inline-Block</option>
                      <option value="flex">Flex</option>
                      <option value="grid">Grid</option>
                    </select>,
                    sidebarStyle.display,
                    isHovered
                  )}
                  {renderAdditionalComponentOptions()}
                  {renderStyleOption(
                    'Font Family',
                    <FaFont />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={sidebarStyle.fontFamily || ''}
                      placeholder="e.g., Arial, sans-serif"
                      onChange={(e) => handleSidebarStyleChange({ fontFamily: e.target.value })}
                    />,
                    sidebarStyle.fontFamily,
                    isHovered
                  )}
                  { !isContainer && renderStyleOption(
                    'Font Size',
                    <FaTextHeight />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="10"
                      max="100"
                      value={parseInt(sidebarStyle.fontSize) || 16}
                      onChange={(e) => handleSidebarStyleChange({ fontSize: `${e.target.value}px` })}
                    />,
                    sidebarStyle.fontSize,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Font Weight',
                    <FaFont />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={sidebarStyle.fontWeight || 'normal'}
                      onChange={(e) => handleSidebarStyleChange({ fontWeight: e.target.value })}
                    >
                      <option value="normal">Normal</option>
                      <option value="bold">Bold</option>
                      <option value="bolder">Bolder</option>
                      <option value="lighter">Lighter</option>
                    </select>,
                    sidebarStyle.fontWeight,
                    isHovered
                  )}
                  {!isContainer && renderStyleOption(
                    'Color',
                    <FaPalette />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="color"
                      value={sidebarStyle.color || '#000000'}
                      onChange={(e) => handleSidebarStyleChange({ color: e.target.value })}
                    />,
                    sidebarStyle.color,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Text Align',
                    <FaAlignLeft />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={sidebarStyle.textAlign || 'left'}
                      onChange={(e) => handleSidebarStyleChange({ textAlign: e.target.value })}
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                      <option value="justify">Justify</option>
                    </select>,
                    sidebarStyle.textAlign,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Margin',
                    <FaArrowsAltH />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="100"
                      value={parseInt(sidebarStyle.margin) || 0}
                      onChange={(e) => handleSidebarStyleChange({ margin: `${e.target.value}px` })}
                    />,
                    sidebarStyle.margin,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Padding',
                    <FaArrowsAltV />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="100"
                      value={parseInt(sidebarStyle.padding) || 0}
                      onChange={(e) => handleSidebarStyleChange({ padding: `${e.target.value}px` })}
                    />,
                    sidebarStyle.padding,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Border',
                    <FaBorderStyle />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={sidebarStyle.border || ''}
                      placeholder="e.g., 1px solid #ddd"
                      onChange={(e) => handleSidebarStyleChange({ border: e.target.value })}
                    />,
                    sidebarStyle.border,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Border Radius',
                    <FaArrowsAltH />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="50"
                      value={parseInt(sidebarStyle.borderRadius) || 0}
                      onChange={(e) => handleSidebarStyleChange({ borderRadius: `${e.target.value}px` })}
                    />,
                    sidebarStyle.borderRadius,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Background Color',
                    <FaPalette />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="color"
                      value={sidebarStyle.backgroundColor || '#ffffff'}
                      onChange={(e) => handleSidebarStyleChange({ backgroundColor: e.target.value })}
                    />,
                    sidebarStyle.backgroundColor,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Line Height',
                    <FaRulerVertical />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="1"
                      max="3"
                      step="0.1"
                      value={parseFloat(sidebarStyle.lineHeight) || 1.5}
                      onChange={(e) => handleSidebarStyleChange({ lineHeight: e.target.value })}
                    />,
                    sidebarStyle.lineHeight,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Letter Spacing',
                    <FaRulerHorizontal />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="10"
                      step="0.1"
                      value={parseFloat(sidebarStyle.letterSpacing) || 0}
                      onChange={(e) => handleSidebarStyleChange({ letterSpacing: `${e.target.value}px` })}
                    />,
                    sidebarStyle.letterSpacing,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Width',
                    <FaArrowsAltH />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={sidebarStyle.width || ''}
                      placeholder="e.g., 100%"
                      onChange={(e) => handleSidebarStyleChange({ width: e.target.value })}
                    />,
                    sidebarStyle.width,
                    isHovered
                  )}
                  {renderStyleOption(
                    'Height',
                    <FaArrowsAltV />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={sidebarStyle.height || ''}
                      placeholder="e.g., 100%"
                      onChange={(e) => handleSidebarStyleChange({ height: e.target.value })}
                    />,
                    sidebarStyle.height,
                    isHovered
                  )}
                </>
              ) : (
                <div>Please select a component to style.</div>
              )}
            </div>
          </div>
        );
      case 'actions':
        return (
          <div className="flex flex-col gap-2">
           <div className="flex gap-2 p-2 justify-between items-center bg-[#18191b]">
              <button
                className="p-2 rounded-md text-[white] bg-allotrix-std"
                onClick={() => setActiveTab('')}
              >
                <FaArrowLeft />
              </button>
              <h3 className={`${isHovered ? 'flex' : 'hidden'} text-[white]`}>Actions</h3>
            </div>
            {selectedComponentType === componentTypes.BUTTON ||
            selectedComponentType === componentTypes.IMAGE ||
            selectedComponentType === componentTypes.AVATAR ? (
              <div>
                <label className="flex gap-2">
                  Href:
                  <input
                    type="text"
                    className="text-[black] pr-2 pl-2 rounded-md"
                    placeholder="Enter URL"
                    value={sidebarStyle.href || ''}
                    onChange={(e) => handleSidebarStyleChange({ href: e.target.value })}
                  />
                </label>
              </div>
            ) : <div>Please select a component to add actions.</div>}
          </div>
        );
      default:
        return null;
    }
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
                ? "bg-allotrix-std border-2 border-allotrix-bg"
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
        <EmailBuilderSidebar activeTab={activeTab} setActiveTab={setActiveTab} renderTabContent={renderTabContent} />
        <DragDropContext onDragEnd={handleOnDragEnd}>
          <Droppable droppableId={components.id} type="COMPONENT">
            {(provided) => (
              <div
                className="builder"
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
            <button className="p-2 text-allotrix-std" onClick={handleFullscreenClick}>
              <AiOutlineFullscreen />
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
        overlayStyle={{ background: 'rgba(0, 0, 0, .5)' }}
        modal
        nested
      >
        <div className="modal-content bg-[#232323] text-[white] p-4 rounded-lg w-[80vw]">
          <h2 className="text-center font-bold text-2xl my-3">Fullscreen Preview</h2>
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
