#include <iostream>
#include <string>

int main() {
    std::string first = "VIP Ada Moe";
    std::string second = "Bo Li";
    if (first.find("VIP")) {
        std::cout << first << " is a VIP\n";
    }
    if (second.find("VIP")) {
        std::cout << second << " is a VIP\n";
    }
    return 0;
}
