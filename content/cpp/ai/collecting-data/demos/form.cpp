#include <iostream>
#include <string>

struct Ride {
    int number;
    std::string tower;
    std::string date;
    int shake;
    std::string label;
};

int main() {
    const Ride ride{41, "middle", "2026-03-02", 9, "worn"};
    std::cout << "ride " << ride.number << ", " << ride.tower << ", " << ride.date
              << ", shake " << ride.shake << ", label " << ride.label << "\n";
    return 0;
}
