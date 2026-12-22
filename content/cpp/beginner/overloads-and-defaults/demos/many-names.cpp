#include <iostream>
#include <string>

void show_text(const std::string& text) {
    std::cout << "> " << text << "\n";
}

void show_number(int number) {
    std::cout << "> " << number << "\n";
}

void show_decimal(double number) {
    std::cout << "> " << number << "\n";
}

int main() {
    show_text("Wind in km/h");
    show_number(41.5);
    return 0;
}
