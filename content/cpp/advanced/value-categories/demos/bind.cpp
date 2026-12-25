#include <iostream>
#include <string>

int main() {
    std::string a = "Ana";
    std::string& r1 = a;
    const std::string& r2 = a + "!";
    std::string&& r3 = a + "?";
    std::cout << r1 << " " << r2 << " " << r3 << "\n";
    return 0;
}
