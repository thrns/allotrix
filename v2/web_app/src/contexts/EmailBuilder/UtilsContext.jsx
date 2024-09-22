import React, { createContext } from "react";
import { FaFill, FaHeading } from "react-icons/fa";

import { AiOutlineUser, AiOutlinePicture } from "react-icons/ai";
import { GoContainer } from "react-icons/go";
import { LuHeading } from "react-icons/lu";
import { CiText } from "react-icons/ci";
import {
  MdOutlineSmartButton,
  MdHtml,
  MdOutlineSpaceBar,
} from "react-icons/md";
import { RxDividerHorizontal } from "react-icons/rx";

export const UtilsContext = createContext();

const UtilsState = ({ children }) => {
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

  const generateUniqueId = () => `_${Math.random().toString(36).substr(2, 9)}`;

  const componentsArray = [
    {
      name: "Container",
      icon: <GoContainer className="text-2xl" />,
      type: componentTypes.CONTAINER,
    },
    {
      name: "Heading",
      icon: <FaHeading className="text-2xl" />,
      type: componentTypes.HEADING,
    },
    {
      name: "Subheading",
      icon: <LuHeading className="text-2xl" />,
      type: componentTypes.SUBHEADING,
    },
    {
      name: "Text",
      icon: <CiText className="text-2xl" />,
      type: componentTypes.TEXT,
    },
    {
      name: "Button",
      icon: <MdOutlineSmartButton className="text-2xl" />,
      type: componentTypes.BUTTON,
    },
    {
      name: "Image",
      icon: <AiOutlinePicture className="text-2xl" />,
      type: componentTypes.IMAGE,
    },
    {
      name: "Avatar",
      icon: <AiOutlineUser className="text-2xl" />,
      type: componentTypes.AVATAR,
    },
    {
      name: "Divider",
      icon: <RxDividerHorizontal className="text-2xl" />,
      type: componentTypes.DIVIDER,
    },
    {
      name: "Spacer",
      icon: <MdOutlineSpaceBar className="text-2xl" />,
      type: componentTypes.SPACER,
    },
    {
      name: "HTML",
      icon: <MdHtml className="text-2xl" />,
      type: componentTypes.HTML,
    },
    {
      name: "Edit Base",
      icon: <FaFill className="text-2xl" />,
      type: componentTypes.BODY,
    },
  ];


  const initialComponents = {
    id: generateUniqueId(),
    type: componentTypes.BODY,
    style: {},
    components: [],
  };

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

  return (
    <UtilsContext.Provider
      value={{
        componentsArray,
        initialComponents,
        componentTypes,
        generateUniqueId,
        initialContent,
      }}
    >
      {children}
    </UtilsContext.Provider>
  );
};

export default UtilsState;