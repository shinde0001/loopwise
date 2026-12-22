#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> guests = {{"valley", 12}};
    if (guests["sumit"] == 0) {
        std::cout << "Nobody at the summit\n";
    }
    std::cout << guests.size() << " stations\n";
    return 0;
}
