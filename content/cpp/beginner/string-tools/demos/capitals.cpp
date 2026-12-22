#include <cctype>
#include <iostream>
#include <string>

std::string upper(std::string text) {
    for (char& c : text) {
        c = std::toupper(static_cast<unsigned char>(c));
    }
    return text;
}

int main() {
    std::string typed = "Valley";
    if (upper(typed) == "VALLEY") {
        std::cout << "Same station\n";
    }
    std::cout << typed << "\n";
    return 0;
}
