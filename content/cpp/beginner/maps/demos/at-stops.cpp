#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> guests = {{"valley", 12}};
    std::cout << guests.at("sumit") << "\n";
    return 0;
}
