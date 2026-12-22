#include <iostream>
#include <string>

int main() {
    int guests = 0;
    std::string rest = "";

    if (std::cin >> guests) {
        std::getline(std::cin, rest);
        std::cout << "Number: " << guests << "\n";
        std::cout << "Left over: [" << rest << "]\n";
    }

    return 0;
}
