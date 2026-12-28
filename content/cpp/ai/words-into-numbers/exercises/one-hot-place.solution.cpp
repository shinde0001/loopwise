#include <iostream>
#include <string>

// The user types the name of a start station: valley, middle or summit.
// Print the three numbers of its one-hot form, in this order: valley, middle, summit,
// for example "0 0 1" for summit. For any other name, print "unknown place".
int main() {
    std::string name;
    std::cin >> name;
    if (name == "valley") {
        std::cout << "1 0 0\n";
    } else if (name == "middle") {
        std::cout << "0 1 0\n";
    } else if (name == "summit") {
        std::cout << "0 0 1\n";
    } else {
        std::cout << "unknown place\n";
    }
    return 0;
}
