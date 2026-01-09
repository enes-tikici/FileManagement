import React from "react";
import "./Toolbar.styles.css";
import { useViewContext } from "../../context/view-context/view-context";
import IconTrash from "../../assets/icons/IconTrash";
import { useParams } from "react-router-dom";
import { useViewContext } from "../../context/view-context/view-context";
import CreateFolderModal from "../../modals/CreateFolderModal/CreateFolderModal";
import CreateFileModal from "../../modals/CreateFileModal/CreateFileModal";
import { useModal } from "../../context/modal-context/modal-context";

const Toolbar = () => {
  const viewContext = useViewContext();
  const params = useParams();
  const folder = useFolderQuery(params.id);
  const modal = useModal();

  const handleClickCreateModal = () => {
    modal.appear({
      title: "Yeni Klasör",
      children: (props) => (
        <CreateFolderModal {...props} parentFolderId={params.id} />
      ),
    });
  };
  const handleClickCreateFileModal = () => {
    modal.appear({
      title: "Yeni Klasör",
      children: (props) => (
        <CreateFileModal {...props} parentFolderId={params.id} />
      ),
    });
  };
  const handleRemoveSelect = () => {
    const files = viewContext.selectedItems.filter((i) => Boolean(item.url));
    const folders = viewContext.selectedItems.filter((i) => !Boolean(item.url));

    files.forEach((file) => {
      folder.removeFile.mutateAsync(file.id);
    });
    folders.forEach((f) => {
      folder.removeFolder.mutateAsync(f.id);
    });
  };
  const isSelected = Boolean(viewContext.selectedItems.lenght);
  return (
    <div className="toolbar">
      <button onClick={handleClickCreateModal}>Create Folder</button>
      <button onClick={handleClickCreateFileModal}>Create File</button>
      <button onClick={viewContext.toggleType}>Toggle View Type</button>
      {isSelected && (
        <button onClick={handleRemoveSelect}>
          <IconTrash />
        </button>
      )}
    </div>
  );
};

export default Toolbar;
