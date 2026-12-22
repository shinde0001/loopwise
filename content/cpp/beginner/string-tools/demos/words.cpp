#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::istringstream in("cabin 7   ready");
    std::string word;
    int count = 0;
    while (in >> word) {
        count++;
        std::cout << count << ": " << word << "\n";
    }
    return 0;
}
