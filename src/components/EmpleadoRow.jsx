import EmpleadoAvatar from "./EmpleadoAvatar";

const EmpleadoRow = ({ empleado }) => {
  return (
    <div className="flex items-center border-b border-gray-700 p-4">
      
      <EmpleadoAvatar pic={empleado.pic} />

      <div className="ml-4">
        <h6 className="font-semibold">{empleado.fullName}</h6>
        <p className="text-sm text-gray-400"></p>
        <span className="ml-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">
          {empleado.department}
        </span>
      </div>

    </div>
  );
};

export default EmpleadoRow;