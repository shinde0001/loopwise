#include <iostream>
#include <string>
#include <vector>

int main() {
    int speed = 0;
    std::string mode = "stopped";
    std::string order = "";
    while (std::cin >> order) {
        if (order == "set") {
            std::string what = "";
            std::cin >> what;
            if (what == "speed") {
                std::cin >> speed;
            } else {
                std::cin >> mode;
            }
        } else if (order == "undo") {
            std::string what = "";
            std::cin >> what;
            std::cout << "nothing to undo\n";
        } else if (order == "show") {
            std::cout << "speed " << speed << ", mode " << mode << "\n";
        }
    }
    return 0;
}
