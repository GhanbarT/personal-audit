export const getCategoryColor = (category: string) => {
  const colors = {
    Health: 'bg-chart-3 text-white',
    Car: 'bg-chart-1 text-white',
    Food: 'bg-chart-4 text-white',
    Entertainment: 'bg-chart-5 text-white',
  };
  return (
    colors[category as keyof typeof colors] || 'bg-muted text-muted-foreground'
  );
};
