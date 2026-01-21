import Button from "./Button";

const List = [
  "All",
  "Music",
  "JavaScript",
  "System Design",
  "Algorithms",
  "Gaming",
  "Live",
  "Cricket",
  "Cooking",
  "News",
  "Comedy",
  "Movies",
  "Technology",
  "Podcasts",
  "Vlogs",
  "Education",
];

const ButtonList = () => {
  return (
    <div className="flex overflow-x-auto no-scrollbar py-3 px-4 gap-2">
      {List.map((name, index) => (
        <Button key={index} name={name} />
      ))}
    </div>
  );
};

export default ButtonList;
