#include <iostream>
#include <string>

int main() {
    std::string line = "Bo Li,2";
    std::size_t end = line.find(';');
    std::cout << "Name: " << line.substr(0, end) << "\n";
    std::cout << "Guests: " << line.substr(end + 1) << "\n";
    return 0;
}
