#include <iostream>
#include <string>

void show(const std::string& text) {
    std::cout << "> " << text << "\n";
}

void show(int number) {
    std::cout << "> " << number << "\n";
}

void show(double number) {
    std::cout << "> " << number << "\n";
}

int main() {
    show("Wind in km/h");
    show(41.5);
    return 0;
}
