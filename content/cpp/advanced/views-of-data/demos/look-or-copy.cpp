#include <iostream>
#include <string>
#include <string_view>

int main() {
    std::string message = "Valley;wind;45";
    std::string copy = message.substr(0, 6);
    std::string_view view = std::string_view(message).substr(0, 6);
    message[0] = 'H';
    std::cout << "copy: " << copy << "\n";
    std::cout << "view: " << view << "\n";
    return 0;
}
