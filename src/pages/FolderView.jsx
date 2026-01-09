import React from "react";
import { useFolderQuery } from "../queries/useFolderQuery";
import { useParams } from "react-router-dom";
import Main from "../layouts/Main";
import TreeMenu from "../components/tree-menu/TreeMenu";
import TreeMenuItem from "../components/tree-menu/TreeMenuItem";
import { useModal } from "../context/modal-context/modal-context";
import CreateFolderModal from "../modals/CreateFolderModal/CreateFolderModal";
import ListView from "../components/list-view/ListView.Jsx";
import GridView from "../components/grid-view/GridView";
import { useViewContext } from "../context/view-context/view-context";
import Toolbar from "../components/toolbar/Toolbar";
import PreviewImage from "../components/previev-image/PreviewImage";

export const FolderView = () => {
  const viewContext = useViewContext();
  const modal = useModal();
  const params = useParams();

  const folder = useFolderQuery(params.id);
  const name =
    !params.id || params.id === "null" ? "Kök Klasör" : folder.find.data?.name;

  const handleClickCreateModal = () => {
    modal.appear({
      title: "Yeni Klasör",
      children: (props) => (
        <CreateFolderModal {...props} parentFolderId={params.id} />
      ),
    });
  };

  return (
    <Main
      preview={<PreviewImage />}
      toolbar={<Toolbar />}
      folderName={name}
      sidebar={
        <>
          <button onClick={handleClickCreateModal} className="create-button">
            Create
          </button>
          <TreeMenuItem name="Kök klasör" id="null" defaultExpended={true} />
        </>
      }
      content={
        viewContext.type === "list" ? (
          <ListView files={folder.files.data} folsers={folder.list.data} />
        ) : (
          <GridView files={folder.files.data} folsers={folder.list.data} />
        )
      }
    />
  );
};
