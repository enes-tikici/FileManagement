import { useFormik } from "formik";
import React from "react";
import { useModal } from "../../context/modal-context/modal-context";
import * as yup from yup;
import { useParams } from "react-router-dom";
import { useFolderQuery } from "../../queries/useFolderQuery";

const validationSchema =yup.object({
    name:yup.string().required("isim zorunludur!!")
})

const CreateFolderModal = ({ modalId ,parentFolderId}) => {
  const modal = useModal();

  const param = useParams();
  const folder = useFolderQuery(parentFolderId);
  const form = useFormik({
    initialValues: {
      name: "",
    },
    validationSchema,
  });

  const parentId = parentFolderId==="null"? null :parentFolderId||null

  const handleOk = () => {
    form.validateForm().then((response)=>{
        if(Object.keys(response).length) return;
        folder.addSubfolder.mutateAsync({...form.values,parentId})
        .then(()=>{
            modal.disappear(modalId);
        })
    })
  };
  return (
    <>
      <div className="modal-body">
        <form onSubmit={form.handleSubmit}>
            <div className="input-group">
          <label htmlFor="name">Klasör Adı</label>
          <input
            id="name"
            name="name"
            onChange={form.handleChange}
            value={form.values.email}
            placeholder="bir isim sağlayın"
          />
          <span className="input-error">{form.errors.name}</span>
          </div>
        </form>
      </div>
      <div className="modal-footer">
        <button onClick={handleOk}>ok</button>
      </div>
    </>
  );
};

export default CreateFolderModal;
