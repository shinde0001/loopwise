#include <iostream>
#include <string>
#include <string_view>

std::string make_station() {
    return "Valley station, lower terminal";
}

int main() {
    std::string_view name = make_station();
    std::cout << name << "\n";
    return 0;
}
