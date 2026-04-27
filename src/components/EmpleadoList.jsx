import EmpleadoRow from "./EmpleadoRow";

const EmpleadoList = ({ empleados }) => {
  return (
    <div className="max-w-4xl mx-auto mt-10 border border-gray-700 rounded-lg bg-gray-900">
      {empleados.map((empleado) => (
        <EmpleadoRow key={empleado.id} empleado={empleado} />
      ))}
    </div>
  );
};

export default EmpleadoList;