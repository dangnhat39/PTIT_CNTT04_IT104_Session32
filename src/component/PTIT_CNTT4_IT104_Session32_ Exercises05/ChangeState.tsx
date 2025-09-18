import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ChangeState() {
  const dispatch = useDispatch();
  const { company } = useSelector((state: any) => state.companyState);

  return (
    <div>
      <h2>Company: {company}</h2>
      <button onClick={() => dispatch({ type: "CHANGE_COMPANY" })}>
        Change state
      </button>
    </div>
  );
}
