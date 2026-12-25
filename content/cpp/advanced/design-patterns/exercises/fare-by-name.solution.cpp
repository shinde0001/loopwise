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
        words >> first;
        if (first == "add") {
            std::string name;
            int percent = 0;
            words >> name >> percent;
            fares[name] = [percent](int base) { return base * percent / 100; };
            std::cout << "Added " << name << "\n";
            continue;
        }
        int base = 0;
        words >> base;
        auto found = fares.find(first);
        if (found == fares.end()) {
            std::cout << "No such fare: " << first << "\n";
        } else {
            std::cout << first << ": " << found->second(base) << "\n";
        }
    }
    return 0;
}
