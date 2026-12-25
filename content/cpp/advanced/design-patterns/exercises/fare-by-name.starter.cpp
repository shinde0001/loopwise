#include <functional>
#include <iostream>
#include <map>
#include <sstream>
#include <string>

int main() {
    std::map<std::string, std::function<int(int)>> fares;
    fares["adult"] = [](int base) { return base; };
    fares["child"] = [](int base) { return base / 2; };
    std::string text;
    while (std::getline(std::cin, text)) {
        std::istringstream words(text);
        std::string first;
        int number = 0;
        words >> first >> number;
        std::cout << first << ": " << number << "\n";
    }
    return 0;
}
