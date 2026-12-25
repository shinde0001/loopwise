#include <iostream>
#include <string>
#include <string_view>

bool is_known(std::string_view station) {
    return station == "Valley" || station == "Summit";
}

int main() {
    std::string message = "Valley;wind;45";
    std::string_view whole = message;
    std::cout << is_known(whole.substr(0, 6)) << is_known("Summit") << is_known(message) << "\n";
    return 0;
}
