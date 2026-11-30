const Shimmer = () => {
  return (
    <div className="flex flex-wrap">
      {Array.from({ length: 16 }, (_, index) => (
        <div
          key={index}
          className="p-4 m-3 w-[250px] bg-gray-100 rounded-lg h-[450px]"
        />
      ))}

    </div>
  );
};

export default Shimmer;
