import React, { createContext, useContext, useEffect, useState, useRef} from "react";
import {
  FaArrowLeft,
  FaBorderStyle,
  FaFont,
  FaTextHeight,
  FaAlignLeft,
  FaPalette,
  FaArrowsAltH,
  FaArrowsAltV,
  FaExpandArrowsAlt,
  FaRulerHorizontal,
  FaRulerVertical,
} from "react-icons/fa";

import { UtilsContext } from "./UtilsContext";
// import { EmailBuilderContext } from "../contexts/EmailBuilder/EmailBuilderContext";

export const StyleContext = createContext();

const StyleState = ({ children }) => {

    const {initialComponents, componentTypes, componentsArray, generateUniqueId, initialContent} = useContext(UtilsContext)
    // const { allotmentTemplates, reAllotmentTemplates,  } = useContext(EmailBuilderContext);


  const [activeTab, setActiveTab] = useState("components");
  const [selectedComponentId, setSelectedComponentId] = useState(null);
  const [selectedComponentType, setSelectedComponentType] = useState(null);
  const [bodyStyle, setBodyStyle] = useState({});
  const [sidebarStyle, setSidebarStyle] = useState({});
  const [selectedDisplay, setSelectedDisplay] = useState("");
  const [components, setComponents] = useState(initialComponents);
  const [exportedHtml, setExportedHtml] = useState("");

  const iframeRef = useRef(null);



    //====UTILITY FUNCTIONS=====//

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
    } else {
      setBodyStyle({ ...bodyStyle, ...newStyle });
      updateHtmlContent(components, { ...bodyStyle, ...newStyle });
    }
  };

  const updateComponentHref = (id, href) => {
    const updatedComponents = { ...components };
    const component = findComponentById(updatedComponents, id);
  
    if (component) {
      // Add https:// if href doesn't start with http:// or https://
      if (!href.startsWith('http://') && !href.startsWith('https://')) {
        href = `https://${href}`;
      }
  
      component.href = href;
      setComponents(updatedComponents);
      updateHtmlContent(updatedComponents);
    }
  };
  

  const getComponentStyle = (id) => {
    const component = findComponentById(components, id);
    return component ? component.style : {};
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
          if (component.style.height)
            avatar.style.height = component.style.height;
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



  //====ADDITIONAL COMPONENTS=====//
  const renderAdditionalBodyOptions = () => {
    switch (selectedDisplay) {
      case "flex":
        return (
          <>
            <label className="flex gap-2 rounded-sm">
              Flex Direction:
              <select
                className="text-[black] rounded-sm pr-2 pl-2"
                value={bodyStyle.flexDirection || "row"}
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
                value={bodyStyle.alignItems || "stretch"}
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
                value={bodyStyle.justifyContent || "flex-start"}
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
                value={bodyStyle.gridTemplateColumns || ""}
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
                value={bodyStyle.gridTemplateRows || ""}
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
                value={bodyStyle.gap || ""}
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
                value={sidebarStyle.flexDirection || "row"}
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
                value={sidebarStyle.alignItems || "stretch"}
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
                value={sidebarStyle.justifyContent || "flex-start"}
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
                value={sidebarStyle.gridTemplateColumns || ""}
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
                value={sidebarStyle.gridTemplateRows || ""}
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
                value={sidebarStyle.gap || ""}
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


  //====TABS RENDERER=====//

  const renderTabContent = (isHovered) => {
    let currentSidebarStyle = {};

    if (selectedComponentType === componentTypes.BODY) {
      currentSidebarStyle = bodyStyle;
    } else if (selectedComponentId !== null) {
      currentSidebarStyle = getComponentStyle(selectedComponentId);
    }

    const renderStyleOption = (label, icon, inputElement, value, isHovered) => (
      <div
        className={`flex items-center gap-2 p-2 rounded-md border border-[grey] w-full ${
          !isHovered ? "justify-center" : ""
        }`}
      >
        <div className="text-2xl">{icon}</div>
        {isHovered && (
          <div className="flex flex-col w-full">
            <label className="text-sm text-white">{label}</label>
            <div className="flex flex-col items-start gap-2">
              {inputElement}
              {value !== undefined && (
                <span className="text-white text-sm">{value}</span>
              )}
            </div>
          </div>
        )}
      </div>
    );

    const isContainer = selectedComponentType === componentTypes.CONTAINER;

    switch (activeTab) {
      case "components":
        return (
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 p-2 justify-between items-center bg-[#18191b] ">
              <button
                className="p-2 rounded-md text-[white] bg-allotrix-std"
                onClick={() => setActiveTab("")}
              >
                <FaArrowLeft />
              </button>
              <h3 className={`${isHovered ? "flex" : "hidden"} text-[white]`}>
                Components
              </h3>
            </div>
            <div
              className={`grid ${
                isHovered ? "grid-cols-2" : "grid-cols-1"
              } gap-4`}
            >
              {componentsArray.map((component, index) => (
                <button
                  key={index}
                  className="flex flex-col border-2 border-[#18191b]  py-6 rounded-md items-center justify-center p-2 hover:bg-[#18191b] active:scale-95"
                  onClick={() => addComponent(component.type)}
                >
                  {component.icon}
                  <span className={isHovered ? "inline-block" : "hidden"}>
                    {component.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      case "style":
        return (
          <div
            className="flex flex-col gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex gap-2 p-2 justify-between items-center bg-[#18191b]">
              <button
                className="p-2 rounded-md text-[white] bg-allotrix-std"
                onClick={() => setActiveTab("")}
              >
                <FaArrowLeft />
              </button>
              <h3 className={`${isHovered ? "flex" : "hidden"} text-[white]`}>
                Style
              </h3>
            </div>
            <div className="flex flex-col items-start gap-4">
              {selectedComponentType === componentTypes.BODY ? (
                <>
                  {renderStyleOption(
                    "Display",
                    <FaExpandArrowsAlt />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={bodyStyle.display || "block"}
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
                    "Background Color",
                    <FaPalette />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="color"
                      value={bodyStyle.backgroundColor || "#ffffff"}
                      onChange={(e) =>
                        handleSidebarStyleChange({
                          backgroundColor: e.target.value,
                        })
                      }
                    />,
                    bodyStyle.backgroundColor,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Font Family",
                    <FaFont />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={bodyStyle.fontFamily || ""}
                      placeholder="e.g., Arial, sans-serif"
                      onChange={(e) =>
                        handleSidebarStyleChange({ fontFamily: e.target.value })
                      }
                    />,
                    bodyStyle.fontFamily,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Font Size",
                    <FaTextHeight />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="10"
                      max="100"
                      value={parseInt(bodyStyle.fontSize) || 16}
                      onChange={(e) =>
                        handleSidebarStyleChange({
                          fontSize: `${e.target.value}px`,
                        })
                      }
                    />,
                    bodyStyle.fontSize,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Color",
                    <FaPalette />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="color"
                      value={bodyStyle.color || "#000000"}
                      onChange={(e) =>
                        handleSidebarStyleChange({ color: e.target.value })
                      }
                    />,
                    bodyStyle.color,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Margin",
                    <FaArrowsAltH />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={bodyStyle.margin || ""}
                      placeholder="e.g., 20px"
                      onChange={(e) =>
                        handleSidebarStyleChange({ margin: e.target.value })
                      }
                    />,
                    bodyStyle.margin,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Padding",
                    <FaArrowsAltV />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="100"
                      value={parseInt(bodyStyle.padding) || 0}
                      onChange={(e) =>
                        handleSidebarStyleChange({
                          padding: `${e.target.value}px`,
                        })
                      }
                    />,
                    bodyStyle.padding,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Line Height",
                    <FaRulerVertical />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="1"
                      max="3"
                      step="0.1"
                      value={parseFloat(bodyStyle.lineHeight) || 1.5}
                      onChange={(e) =>
                        handleSidebarStyleChange({ lineHeight: e.target.value })
                      }
                    />,
                    bodyStyle.lineHeight,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Text Align",
                    <FaAlignLeft />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={bodyStyle.textAlign || "left"}
                      onChange={(e) =>
                        handleSidebarStyleChange({ textAlign: e.target.value })
                      }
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
                    "Display",
                    <FaExpandArrowsAlt />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={sidebarStyle.display || "block"}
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
                    "Font Family",
                    <FaFont />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={sidebarStyle.fontFamily || ""}
                      placeholder="e.g., Arial, sans-serif"
                      onChange={(e) =>
                        handleSidebarStyleChange({ fontFamily: e.target.value })
                      }
                    />,
                    sidebarStyle.fontFamily,
                    isHovered
                  )}
                  {!isContainer &&
                    renderStyleOption(
                      "Font Size",
                      <FaTextHeight />,
                      <input
                        type="range"
                        className="text-[black] pr-2 pl-2 rounded-md"
                        min="10"
                        max="100"
                        value={parseInt(sidebarStyle.fontSize) || 16}
                        onChange={(e) =>
                          handleSidebarStyleChange({
                            fontSize: `${e.target.value}px`,
                          })
                        }
                      />,
                      sidebarStyle.fontSize,
                      isHovered
                    )}
                  {renderStyleOption(
                    "Font Weight",
                    <FaFont />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={sidebarStyle.fontWeight || "normal"}
                      onChange={(e) =>
                        handleSidebarStyleChange({ fontWeight: e.target.value })
                      }
                    >
                      <option value="normal">Normal</option>
                      <option value="bold">Bold</option>
                      <option value="bolder">Bolder</option>
                      <option value="lighter">Lighter</option>
                    </select>,
                    sidebarStyle.fontWeight,
                    isHovered
                  )}
                  {
                    renderStyleOption(
                      "Color",
                      <FaPalette />,
                      <input
                        className="text-[black] pr-2 pl-2 rounded-md"
                        type="color"
                        value={sidebarStyle.color || "#000000"}
                        onChange={(e) =>
                          handleSidebarStyleChange({ color: e.target.value })
                        }
                      />,
                      sidebarStyle.color,
                      isHovered
                    )}
                  {renderStyleOption(
                    "Text Align",
                    <FaAlignLeft />,
                    <select
                      className="text-[black] pr-2 pl-2 rounded-md"
                      value={sidebarStyle.textAlign || "left"}
                      onChange={(e) =>
                        handleSidebarStyleChange({ textAlign: e.target.value })
                      }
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
                    "Margin",
                    <FaArrowsAltH />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="100"
                      value={parseInt(sidebarStyle.margin) || 0}
                      onChange={(e) =>
                        handleSidebarStyleChange({
                          margin: `${e.target.value}px`,
                        })
                      }
                    />,
                    sidebarStyle.margin,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Padding",
                    <FaArrowsAltV />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="100"
                      value={parseInt(sidebarStyle.padding) || 0}
                      onChange={(e) =>
                        handleSidebarStyleChange({
                          padding: `${e.target.value}px`,
                        })
                      }
                    />,
                    sidebarStyle.padding,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Border",
                    <FaBorderStyle />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={sidebarStyle.border || ""}
                      placeholder="e.g., 1px solid #ddd"
                      onChange={(e) =>
                        handleSidebarStyleChange({ border: e.target.value })
                      }
                    />,
                    sidebarStyle.border,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Border Radius",
                    <FaArrowsAltH />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="50"
                      value={parseInt(sidebarStyle.borderRadius) || 0}
                      onChange={(e) =>
                        handleSidebarStyleChange({
                          borderRadius: `${e.target.value}px`,
                        })
                      }
                    />,
                    sidebarStyle.borderRadius,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Background Color",
                    <FaPalette />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="color"
                      value={sidebarStyle.backgroundColor || "#ffffff"}
                      onChange={(e) =>
                        handleSidebarStyleChange({
                          backgroundColor: e.target.value,
                        })
                      }
                    />,
                    sidebarStyle.backgroundColor,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Line Height",
                    <FaRulerVertical />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="1"
                      max="3"
                      step="0.1"
                      value={parseFloat(sidebarStyle.lineHeight) || 1.5}
                      onChange={(e) =>
                        handleSidebarStyleChange({ lineHeight: e.target.value })
                      }
                    />,
                    sidebarStyle.lineHeight,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Letter Spacing",
                    <FaRulerHorizontal />,
                    <input
                      type="range"
                      className="text-[black] pr-2 pl-2 rounded-md"
                      min="0"
                      max="10"
                      step="0.1"
                      value={parseFloat(sidebarStyle.letterSpacing) || 0}
                      onChange={(e) =>
                        handleSidebarStyleChange({
                          letterSpacing: `${e.target.value}px`,
                        })
                      }
                    />,
                    sidebarStyle.letterSpacing,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Width",
                    <FaArrowsAltH />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={sidebarStyle.width || ""}
                      placeholder="e.g., 100%"
                      onChange={(e) =>
                        handleSidebarStyleChange({ width: e.target.value })
                      }
                    />,
                    sidebarStyle.width,
                    isHovered
                  )}
                  {renderStyleOption(
                    "Height",
                    <FaArrowsAltV />,
                    <input
                      className="text-[black] pr-2 pl-2 rounded-md"
                      type="text"
                      value={sidebarStyle.height || ""}
                      placeholder="e.g., 100%"
                      onChange={(e) =>
                        handleSidebarStyleChange({ height: e.target.value })
                      }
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
                        onChange={(e) =>{
                            handleSidebarStyleChange({ href: e.target.value })
                            updateComponentHref(selectedComponentId, e.target.value)
                        }
                           
                        }
                      />
                    </label>
                  </div>
                ) : (
                  <div>Please select a component to add actions.</div>
                )}
              </div>
            );
      default:
        return null;
    }
  };

  return (
    <StyleContext.Provider
      value={{
        componentsArray,
        bodyStyle,
        setBodyStyle,
        findComponentById,
        sidebarStyle,
        setSidebarStyle,
        componentTypes,
        renderTabContent,
        addComponent,
        selectedComponentId,
        setSelectedComponentId,
        selectedComponentType,
        setSelectedComponentType,
        selectedDisplay, 
        setSelectedDisplay,
        activeTab, 
        setActiveTab,
        components, setComponents,
        updateHtmlContent,
        exportedHtml, setExportedHtml,iframeRef
      }}
    >
      {children}
    </StyleContext.Provider>
  );
};

export default StyleState;
