import Image from "next/image";
import React, { useState } from "react";
import Chat from "./Modals/MaphyAI/Chat";

const MaphyAI = () => {
  const [showChat, setShowChat] = useState<boolean>(false);
  return (
    <div className="fixed bottom-8 lg:bottom-5 right-5 z-50 ">
      {showChat && <Chat onClose={() => setShowChat(false)} />}
      <button
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        onClick={() => setShowChat(!showChat)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 transition duration-150 hover:scale-120"
      >
        <Image
          src={"/maphyai/maphyai.png"}
          alt="Open MaphyAI"
          width={56}
          height={56}
          className="h-10 w-10 lg:h-14 lg:w-14"
        />
      </button>
    </div>
  );
};

export default MaphyAI;
