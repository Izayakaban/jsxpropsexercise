function InventoryItem ({name, type, quantity = 0, price = 0 })
{
	const totalValue = quantity * price
	return (
		<div>
			<h2>{name} ({type})</h2>

			{quantity < 5 && (
				<Message> Low stock alert! {quantity} remaining.</Message>
			)}

			{totalValue > 1000 && (
				<Message> High value - consider extra security...</Message>
			)}
		</div>
	);
}
