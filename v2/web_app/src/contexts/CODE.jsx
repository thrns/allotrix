import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const componentTypes = {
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

const initialContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Preview</title>
    <style>
      /* Include the .highlight style directly in the iframe's document */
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

const App = () => {
  const [components, setComponents] = useState([]);
  const [bodyStyle, setBodyStyle] = useState({});
  const [selectedComponentIndex, setSelectedComponentIndex] = useState(null);
  const [selectedComponentType, setSelectedComponentType] = useState(null);
  const [exportedHtml, setExportedHtml] = useState("");
  const [activeTab, setActiveTab] = useState("components");
  const iframeRef = useRef(null);

  const addComponent = (type) => {
    const newComponent = { type, content: "", style: {}, href: "" };
    setComponents([...components, newComponent]);
  };

  const removeComponent = (index) => {
    const newComponents = [...components];
    newComponents.splice(index, 1);
    setComponents(newComponents);
    updateHtmlContent(newComponents);
    setSelectedComponentIndex(null);
  };

  const updateComponent = (index, content) => {
    const newComponents = [...components];
    newComponents[index].content = content;
    setComponents(newComponents);
    updateHtmlContent(newComponents);
  };

  const updateComponentStyle = (index, newStyle) => {
    const newComponents = [...components];
    newComponents[index].style = { ...newComponents[index].style, ...newStyle };
    setComponents(newComponents);
    updateHtmlContent(newComponents);
  };

  const updateBodyStyle = (style) => {
    const newBodyStyle = { ...bodyStyle, ...style };
    setBodyStyle(newBodyStyle);
    updateHtmlContent(components, newBodyStyle);
  };

  const handleFileChange = (index, file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      updateComponent(index, event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const updateHtmlContent = (components, bodyStyleUpdate = bodyStyle) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(initialContent, "text/html");
    const contentDiv = doc.querySelector("#content");

    Object.assign(doc.body.style, bodyStyleUpdate);

    components.forEach((component) => {
      let element;
      switch (component.type) {
        case componentTypes.HEADING:
          element = doc.createElement("h1");
          element.textContent = component.content;
          break;
        case componentTypes.SUBHEADING:
          element = doc.createElement("h2");
          element.textContent = component.content;
          break;
        case componentTypes.TEXT:
          element = doc.createElement("p");
          element.textContent = component.content;
          break;
        case componentTypes.BUTTON:
          element = doc.createElement("a");
          element.textContent = component.content || "Button";
          element.href = component?.href;
          element.style.display = "inline-block";
          element.style.padding = "10px 20px";
          element.style.textDecoration = "none";
          element.style.color = "white";
          element.style.backgroundColor = "blue";
          element.style.borderRadius = "5px";
          break;
        case componentTypes.IMAGE:
          element = doc.createElement("a");
          const img = doc.createElement("img");
          img.src = component.content || "";
          img.alt = "Image";
          element.appendChild(img);
          element.href = component?.href;
          break;
        case componentTypes.AVATAR:
          element = doc.createElement("a");
          const avatar = doc.createElement("img");
          avatar.src = component.content || "";
          avatar.alt = "Avatar";
          avatar.style.width = "50px";
          avatar.style.height = "50px";
          avatar.style.borderRadius = "50%";
          element.appendChild(avatar);
          element.href = component?.href;
          break;
        case componentTypes.DIVIDER:
          element = doc.createElement("hr");
          break;
        case componentTypes.SPACER:
          element = doc.createElement("div");
          element.style.height = component.content || "20px";
          break;
        case componentTypes.HTML:
          element = doc.createElement("div");
          element.innerHTML = component.content;
          break;
        default:
          break;
      }
      Object.assign(element.style, component.style);
      contentDiv.appendChild(element);
    });

    const updatedHtml = new XMLSerializer().serializeToString(doc);
    setExportedHtml(updatedHtml);
    if (iframeRef.current) {
      iframeRef.current.srcdoc = updatedHtml;
    }
  };

  const updateComponentHref = (index, href) => {
    if (index !== null && components && components[index]) {
      const updatedComponents = [...components];
      const componentToUpdate = { ...updatedComponents[index] };

      if (
        componentToUpdate.type === componentTypes.BUTTON ||
        componentToUpdate.type === componentTypes.IMAGE ||
        componentToUpdate.type === componentTypes.AVATAR
      ) {
        componentToUpdate.href = href;
      }

      updatedComponents[index] = componentToUpdate;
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
  const [selectedDisplay, setSelectedDisplay] = useState("");

  const renderAdditionalOptions = () => {
    switch (selectedDisplay) {
      case "flex":
        return (
          <>
            <label>
              Flex Direction:
              <select
                onChange={(e) =>
                  updateComponentStyle(selectedComponentIndex, {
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
            <label>
              Align Items:
              <select
                onChange={(e) =>
                  updateComponentStyle(selectedComponentIndex, {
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
            <label>
              Justify Content:
              <select
                onChange={(e) =>
                  updateComponentStyle(selectedComponentIndex, {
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
            <label>
              Grid Template Columns:
              <input
                type="text"
                placeholder="e.g., 1fr 1fr"
                onChange={(e) =>
                  updateComponentStyle(selectedComponentIndex, {
                    gridTemplateColumns: e.target.value,
                  })
                }
              />
            </label>
            <label>
              Grid Template Rows:
              <input
                type="text"
                placeholder="e.g., auto"
                onChange={(e) =>
                  updateComponentStyle(selectedComponentIndex, {
                    gridTemplateRows: e.target.value,
                  })
                }
              />
            </label>
            <label>
              Gap:
              <input
                type="text"
                placeholder="e.g., 10px"
                onChange={(e) =>
                  updateComponentStyle(selectedComponentIndex, {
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
  const renderTabContent = () => {
    switch (activeTab) {
      case "components":
        return (
          <div>
            <h3>Components</h3>
            <button onClick={() => addComponent(componentTypes.HEADING)}>
              Heading
            </button>
            <button onClick={() => addComponent(componentTypes.SUBHEADING)}>
              Subheading
            </button>
            <button onClick={() => addComponent(componentTypes.TEXT)}>
              Text
            </button>
            <button onClick={() => addComponent(componentTypes.BUTTON)}>
              Button
            </button>
            <button onClick={() => addComponent(componentTypes.IMAGE)}>
              Image
            </button>
            <button onClick={() => addComponent(componentTypes.AVATAR)}>
              Avatar
            </button>
            <button onClick={() => addComponent(componentTypes.DIVIDER)}>
              Divider
            </button>
            <button onClick={() => addComponent(componentTypes.SPACER)}>
              Spacer
            </button>
            <button onClick={() => addComponent(componentTypes.HTML)}>
              Html
            </button>
            <button
              onClick={() => {
                setSelectedComponentType(componentTypes.BODY);
                setActiveTab("style");
              }}
            >
              Edit Body
            </button>
          </div>
        );
      case "style":
        return (
          <div className="style-editor" onClick={(e) => e.stopPropagation()}>
            <h3>Style</h3>
            {selectedComponentType === componentTypes.BODY ? (
              <>
                {/*THIS IS FOR BODY TAG */}

                <label>
                  Display:
                  <select
                    onChange={(e) => {
                      const value = e.target.value;
                      setSelectedDisplay(value);
                      updateComponentStyle(selectedComponentIndex, {
                        display: value,
                      });
                    }}
                  >
                    <option value="block">Block</option>
                    <option value="inline">Inline</option>
                    <option value="inline-block">Inline-Block</option>
                    <option value="flex">Flex</option>
                    <option value="grid">Grid</option>
                  </select>
                </label>
                {renderAdditionalOptions()}

                <label>
                  Align Items:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        alignItems: e.target.value,
                      })
                    }
                  >
                    <option value="stretch">Stretch</option>
                    <option value="center">Center</option>
                    <option value="flex-start">Flex-Start</option>
                    <option value="flex-end">Flex-End</option>
                    <option value="baseline">Baseline</option>
                  </select>
                </label>
                <label>
                  Justify Content:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        justifyContent: e.target.value,
                      })
                    }
                  >
                    <option value="flex-start">Flex-Start</option>
                    <option value="center">Center</option>
                    <option value="flex-end">Flex-End</option>
                    <option value="space-between">Space-Between</option>
                    <option value="space-around">Space-Around</option>
                    <option value="space-evenly">Space-Evenly</option>
                  </select>
                </label>
                <label>
                  Align Self:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        alignSelf: e.target.value,
                      })
                    }
                  >
                    <option value="auto">Auto</option>
                    <option value="flex-start">Flex-Start</option>
                    <option value="center">Center</option>
                    <option value="flex-end">Flex-End</option>
                    <option value="baseline">Baseline</option>
                    <option value="stretch">Stretch</option>
                  </select>
                </label>
                <label>
                  Background Image:
                  <input
                    type="text"
                    placeholder="e.g., url('path/to/image.jpg')"
                    onChange={(e) =>
                      updateBodyStyle({ backgroundImage: e.target.value })
                    }
                  />
                </label>
                <label>
                  Background Repeat:
                  <input
                    type="text"
                    placeholder="e.g., no-repeat"
                    onChange={(e) =>
                      updateBodyStyle({ backgroundRepeat: e.target.value })
                    }
                  />
                </label>
                <label>
                  Background Position:
                  <input
                    type="text"
                    placeholder="e.g., center top"
                    onChange={(e) =>
                      updateBodyStyle({ backgroundPosition: e.target.value })
                    }
                  />
                </label>
                <label>
                  Background Size:
                  <input
                    type="text"
                    placeholder="e.g., cover"
                    onChange={(e) =>
                      updateBodyStyle({ backgroundSize: e.target.value })
                    }
                  />
                </label>
                <label>
                  Font Family:
                  <input
                    type="text"
                    placeholder="e.g., Arial, sans-serif"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        fontFamily: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Font Size:
                  <input
                    type="number"
                    placeholder="e.g., 24"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        fontSize: `${e.target.value}px`,
                      })
                    }
                  />
                </label>
                <label>
                  Font Weight:
                  <input
                    type="text"
                    placeholder="e.g., bold"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        fontWeight: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Color:
                  <input
                    type="color"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        color: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Text Align:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        textAlign: e.target.value,
                      })
                    }
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                    <option value="justify">Justify</option>
                  </select>
                </label>
                <label>
                  Margin:
                  <input
                    type="text"
                    placeholder="e.g., 10px 0"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        margin: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Padding:
                  <input
                    type="text"
                    placeholder="e.g., 5px"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        padding: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Border:
                  <input
                    type="text"
                    placeholder="e.g., 1px solid #ddd"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        border: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Border Radius:
                  <input
                    type="text"
                    placeholder="e.g., 12px"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        borderRadius: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Background Color:
                  <input
                    type="color"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        backgroundColor: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Line Height:
                  <input
                    type="text"
                    placeholder="e.g., 1.5"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        lineHeight: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Letter Spacing:
                  <input
                    type="text"
                    placeholder="e.g., 1px"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        letterSpacing: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Width:
                  <input
                    type="text"
                    placeholder="e.g., 100%"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        width: e.target.value,
                      })
                    }
                  />
                </label>
              </>
            ) : selectedComponentIndex !== null ? (
              <>
                {/*THIS IS FOR COMPONENTS */}

                <label>
                  Display:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        display: e.target.value,
                      })
                    }
                  >
                    <option value="block">Block</option>
                    <option value="inline">Inline</option>
                    <option value="inline-block">Inline-Block</option>
                    <option value="flex">Flex</option>
                    <option value="grid">Grid</option>
                  </select>
                </label>
                <label>
                  Align Items:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        alignItems: e.target.value,
                      })
                    }
                  >
                    <option value="stretch">Stretch</option>
                    <option value="center">Center</option>
                    <option value="flex-start">Flex-Start</option>
                    <option value="flex-end">Flex-End</option>
                    <option value="baseline">Baseline</option>
                  </select>
                </label>
                <label>
                  Justify Content:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        justifyContent: e.target.value,
                      })
                    }
                  >
                    <option value="flex-start">Flex-Start</option>
                    <option value="center">Center</option>
                    <option value="flex-end">Flex-End</option>
                    <option value="space-between">Space-Between</option>
                    <option value="space-around">Space-Around</option>
                    <option value="space-evenly">Space-Evenly</option>
                  </select>
                </label>
                <label>
                  Align Self:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        alignSelf: e.target.value,
                      })
                    }
                  >
                    <option value="auto">Auto</option>
                    <option value="flex-start">Flex-Start</option>
                    <option value="center">Center</option>
                    <option value="flex-end">Flex-End</option>
                    <option value="baseline">Baseline</option>
                    <option value="stretch">Stretch</option>
                  </select>
                </label>
                <label>
                  Font Family:
                  <input
                    type="text"
                    placeholder="e.g., Arial, sans-serif"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        fontFamily: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Font Size:
                  <input
                    type="number"
                    placeholder="e.g., 24"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        fontSize: `${e.target.value}px`,
                      })
                    }
                  />
                </label>
                <label>
                  Font Weight:
                  <input
                    type="text"
                    placeholder="e.g., bold"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        fontWeight: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Color:
                  <input
                    type="color"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        color: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Text Align:
                  <select
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        textAlign: e.target.value,
                      })
                    }
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                    <option value="justify">Justify</option>
                  </select>
                </label>
                <label>
                  Margin:
                  <input
                    type="text"
                    placeholder="e.g., 10px 0"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        margin: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Padding:
                  <input
                    type="text"
                    placeholder="e.g., 5px"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        padding: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Border:
                  <input
                    type="text"
                    placeholder="e.g., 1px solid #ddd"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        border: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Border Radius:
                  <input
                    type="text"
                    placeholder="e.g., 12px"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        borderRadius: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Background Color:
                  <input
                    type="color"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        backgroundColor: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Line Height:
                  <input
                    type="text"
                    placeholder="e.g., 1.5"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        lineHeight: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Letter Spacing:
                  <input
                    type="text"
                    placeholder="e.g., 1px"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        letterSpacing: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Width:
                  <input
                    type="text"
                    placeholder="e.g., 100%"
                    onChange={(e) =>
                      updateComponentStyle(selectedComponentIndex, {
                        width: e.target.value,
                      })
                    }
                  />
                </label>
              </>
            ) : (
              <div>Please select a component to style.</div>
            )}
          </div>
        );
      case "actions":
        return (
          <div>
            {selectedComponentType === componentTypes.BUTTON ||
            selectedComponentType === componentTypes.IMAGE ||
            selectedComponentType === componentTypes.AVATAR ? (
              <div>
                <label>
                  Href:
                  <input
                    type="text"
                    placeholder="Enter URL"
                    value={components[selectedComponentIndex]?.href}
                    onChange={(e) =>
                      updateComponentHref(
                        selectedComponentIndex,
                        e.target.value,
                      )
                    }
                  />
                </label>
              </div>
            ) : null}
            <button onClick={downloadHtmlFile}>Download HTML</button>
          </div>
        );

      default:
        return null;
    }
  };
  useEffect(() => {
    console.log("updateHtmlContent", updateHtmlContent);
    if (iframeRef.current) {
      const iframeDocument = iframeRef.current.contentDocument;
      console.log("iframeDocument", iframeDocument); // Check if document is obtained
      if (iframeDocument) {
        const contentDiv = iframeDocument.querySelector("#content");
        console.log("contentDiv", contentDiv); // Check if contentDiv is found
        if (contentDiv) {
          contentDiv.childNodes.forEach((node, index) => {
            console.log("Node", node); // Check each node
            updateComponentHref(index, node);
            node.classList.remove("highlight");
            if (index === selectedComponentIndex) {
              node.classList.add("highlight");
            }
          });
        }
      }
    }
  }, [selectedComponentIndex]);

  return (
    <div className="App">
      <div className="sidebar">
        <div className="tabs">
          <button onClick={() => setActiveTab("components")}>Components</button>
          <button onClick={() => setActiveTab("style")}>Style</button>
          <button onClick={() => setActiveTab("actions")}>Actions</button>
        </div>
        {renderTabContent()}
      </div>
      <div
        className="builder"
        onClick={(e) => {
          e.stopPropagation(); // Prevent event from bubbling to parent
          setSelectedComponentIndex(null); // Deselect any selected component
        }}
      >
        {components.map((component, index) => (
          <div
            key={index}
            className="component"
            onClick={(e) => {
              e.stopPropagation(); // Prevent event from bubbling to parent
              setSelectedComponentIndex(index); // Select the component
              setSelectedComponentType(component.type);
            }}
          >
            <label>{component.type}</label>
            {component.type === componentTypes.IMAGE ||
            component.type === componentTypes.AVATAR ? (
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(index, e.target.files[0])}
              />
            ) : component.type === componentTypes.DIVIDER ? (
              <span>Divider</span>
            ) : component.type === componentTypes.SPACER ? (
              <input
                type="text"
                placeholder="Height (e.g., 20px)"
                value={component.content}
                onChange={(e) => updateComponent(index, e.target.value)}
              />
            ) : (
              <input
                type="text"
                value={component.content}
                onChange={(e) => updateComponent(index, e.target.value)}
              />
            )}
            <button onClick={() => removeComponent(index)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="preview" onClick={(e) => e.stopPropagation()}>
        <iframe
          ref={iframeRef}
          title="Email Preview"
          style={{ width: "100%", height: "500px", border: "1px solid black" }}
        />
      </div>
    </div>
  );
};

export default App;



