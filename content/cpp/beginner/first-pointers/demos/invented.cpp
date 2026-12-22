#include <iostream>
#include <vector>

struct Cabin {
    int number = 0;
    int guests = 0;
};

Cabin findCabin(const std::vector<Cabin>& cabins, int number) {
    for (const Cabin& c : cabins) {
        if (c.number == number) {
            return c;
        }
    }
    return Cabin{};
}

int main() {
    std::vector<Cabin> cabins = {{4, 12}, {7, 0}};
    Cabin found = findCabin(cabins, 9);
    std::cout << "Cabin 9 has " << found.guests << " guests\n";
    return 0;
}
