#include <iostream>

namespace valley {
    int max_speed() {
        return 10;
    }
}

namespace north {
    int max_speed() {
        return 8;
    }
}

using namespace valley;
using namespace north;

int main() {
    std::cout << max_speed() << "\n";
    return 0;
}
