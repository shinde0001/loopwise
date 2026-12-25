#include <iostream>
#include <string>

enum class Door { open, closing, closed };

std::string label(Door d) {
    switch (d) {
        case Door::open: return "open";
        case Door::closing: return "closing";
        case Door::closed: return "closed";
    }
    return "unknown";
}

int main() {
    Door d = Door::closing;
    std::cout << "Door: " << label(d) << "\n";
    return 0;
}
