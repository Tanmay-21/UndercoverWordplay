import DescriptionInput from "../DescriptionInput";

export default function DescriptionInputExample() {
  return (
    <div className="p-8 bg-background max-w-md mx-auto">
      <DescriptionInput
        currentPlayerName="Alice"
        onSubmit={(desc) => console.log("Description:", desc)}
      />
    </div>
  );
}
