#include <iostream>
#include <string>

int main() {
    std::string a = "Ana";
    std::string& r = a + "!";
    std::cout << r << "\n";
    return 0;
}
