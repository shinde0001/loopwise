#include <iostream>
#include <vector>

struct Cabin {
    int number = 0;
    int guests = 0;
};

Cabin* findCabin(std::vector<Cabin>& cabins, int number) {
    for (Cabin& c : cabins) {
        if (c.number == number) {
            return &c;
        }
    }
    return nullptr;
}

int main() {
    std::vector<Cabin> cabins = {{4, 12}, {7, 0}};
    Cabin* found = findCabin(cabins, 7);
    if (found != nullptr) {
        found->guests = 9;
    }
    std::cout << cabins[1].guests << "\n";
    return 0;
}
