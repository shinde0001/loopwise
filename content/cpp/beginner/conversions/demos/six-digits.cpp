#include <iostream>
#include <string>

int main() {
    double wind = 7.5;
    std::string text = "Wind: " + std::to_string(wind);
    std::cout << text << "\n";
    return 0;
}
