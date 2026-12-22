#include <iomanip>
#include <iostream>
#include <string>

void show(const std::string& label, int value) {
    std::cout << label << ": " << value << "\n";
}

// Write a second function show for double here.

int main() {
    int guests = 0;
    double wind = 0.0;
    std::cin >> guests >> wind;
    show("Guests", guests);
    show("Wind", wind);
    return 0;
}
