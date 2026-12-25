#include <functional>
#include <iostream>
#include <string>
#include <vector>

struct Fare {
    std::string name;
    std::function<int(int)> price;
};

int main() {
    std::vector<Fare> fares;
    fares.push_back({"adult", [](int base) { return base; }});
    fares.push_back({"child", [](int base) { return base / 2; }});
    fares.push_back({"winter", [](int base) { return base + 5; }});
    fares.push_back({"group", [](int base) { return base * 8 / 10; }});
    int base = 0;
    std::cin >> base;
    for (const Fare& f : fares) {
        std::cout << f.name << ": " << f.price(base) << "\n";
    }
    return 0;
}
