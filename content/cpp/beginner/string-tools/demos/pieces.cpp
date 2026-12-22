#include <iostream>
#include <string>

int main() {
    std::string line = "Bo Li;2";
    std::size_t end = line.find(';');
    std::string name = line.substr(0, end);
    std::string number = line.substr(end + 1);
    int guests = std::stoi(number);
    guests = guests + 1;
    std::cout << name << ": " << guests << "\n";
    return 0;
}
