import AppAreaChart from "@/components/custom/AppAreaChart";
import AppBarChart from "@/components/custom/AppBarChart";
import AppPieChart from "@/components/custom/AppPieChart";
import CardList from "@/components/custom/CardList";
import TodoList from "@/components/custom/TodoList";

export default function HomePage() {
  return (
     <div className=" grid grid-cols-1 mb-16 lg:grid-cols-2 2xl:grid-cols-4 gap-4 ">
       <div className=" bg-primary-foreground p-4 border border-gray-500/70 lg:col-span-2 xl:col-span-1 2xl:col-span-2 ">
        <AppBarChart />
       </div>
       <div className=" bg-primary-foreground p-4 border border-gray-500/70 ">
         <CardList title="Latest Transactions" />
       </div>
       <div className=" bg-primary-foreground p-4 border border-gray-500/70 ">
        <AppPieChart />
       </div>
       <div className=" bg-primary-foreground p-4 border border-gray-500/70 ">
         <TodoList />
       </div>
       <div className=" bg-primary-foreground p-4 border border-gray-500/70 lg:col-span-2 xl:col-span-1 2xl:col-span-2 ">
        <AppAreaChart />
       </div>
       <div className=" bg-primary-foreground p-4 border border-gray-500/70 ">
         <CardList title="Popular Content" />
       </div>
     </div>
  );
}
