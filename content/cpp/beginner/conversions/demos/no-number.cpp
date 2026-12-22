#include <iostream>
#include <string>

int main() {
    std::string typed = "eighty";
    int bag = std::stoi(typed);
    std::cout << bag << "\n";
    return 0;
}
