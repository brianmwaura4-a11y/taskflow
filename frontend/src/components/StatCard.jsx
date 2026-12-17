function StatCard({ title, value, icon: Icon, color, background }) {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-[#8B8798]">
                        {title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#252238]">
                        {value}
                    </h2>
                </div>

                <div className={`rounded-xl p-3 ${background}`}>
                    <Icon size={24} className={color} />
                </div>
            </div>
        </div>
    );
}

export default StatCard;
