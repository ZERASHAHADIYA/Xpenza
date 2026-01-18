interface AmountDisplayProps {
  amount: string;
}

const AmountDisplay = ({ amount }: AmountDisplayProps) => {
  return (
    <div className="py-8 text-center">
      <p className="text-4xl font-bold text-foreground">
        ${amount || "0"}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">Enter Amount</p>
    </div>
  );
};

export default AmountDisplay;
