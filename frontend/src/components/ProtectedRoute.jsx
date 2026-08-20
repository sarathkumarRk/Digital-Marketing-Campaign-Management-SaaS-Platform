import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";


function ProtectedRoute({
  children,
  allowedRoles
}) {

  const token =
    localStorage.getItem(
      "access_token"
    );


  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }


  try {

    const decoded =
      jwtDecode(token);


    const role =
      decoded.role;


    if (
      allowedRoles &&
      !allowedRoles.includes(role)
    ) {

      return (
        <Navigate
          to="/login"
          replace
        />
      );

    }


    return children;

  }

  catch (error) {

    console.error(error);


    localStorage.clear();


    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }

}


export default ProtectedRoute;