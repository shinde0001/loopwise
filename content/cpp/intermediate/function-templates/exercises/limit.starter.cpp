#include <iostream>
#include <string>

int limit_wind(int value) {
    if (value < 0) {
        return 0;
    }
    if (value > 40) {
        return 40;
    }
    return value;
}

int main() {
    std::string kind = "";
    while (std::cin >> kind) {
        if (kind == "wind") {
            int wind = 0;
            std::cin >> wind;
            std::cout << "wind " << limit_wind(wind) << "\n";
        } else if (kind == "temp") {
            double temp = 0;
            std::cin >> temp;
            std::cout << "temp ?\n";
        } else {
            std::string skip = "";
            std::cin >> skip;
            std::cout << "unknown\n";
        }
    }
    return 0;
}
