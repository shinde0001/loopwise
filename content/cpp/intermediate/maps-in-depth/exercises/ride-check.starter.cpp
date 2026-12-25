#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> rides;
    std::string order;
    std::string code;
    while (std::cin >> order >> code) {
        if (order == "ride") {
            rides[code]++;
        } else if (order == "ask") {
            std::cout << code << ": " << rides[code] << " rides\n";
        }
    }
    std::cout << "passes: " << rides.size() << "\n";
    return 0;
}
