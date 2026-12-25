#include <iostream>
#include <string>

template <typename T>
T limit_to(T value, T low, T high) {
    if (value < low) {
        return low;
    }
    if (high < value) {
        return high;
    }
    return value;
}

int main() {
    std::string kind = "";
    while (std::cin >> kind) {
        if (kind == "wind") {
            int wind = 0;
            std::cin >> wind;
            std::cout << "wind " << limit_to(wind, 0, 40) << "\n";
        } else if (kind == "temp") {
            double temp = 0;
            std::cin >> temp;
            std::cout << "temp " << limit_to(temp, -30.0, 30.0) << "\n";
        } else {
            std::string skip = "";
            std::cin >> skip;
            std::cout << "unknown\n";
        }
    }
    return 0;
}
