// file: valley.hpp
#pragma once

namespace valley {
    int max_speed();
}
// file: valley.cpp
#include "valley.hpp"

namespace valley {
    int max_speed() {
        return 10;
    }
}
// file: north.hpp
#pragma once

namespace north {
    int max_speed();
}
// file: north.cpp
#include "north.hpp"

namespace north {
    int max_speed() {
        return 8;
    }
}
// file: main.cpp
#include <iostream>
#include "north.hpp"
#include "valley.hpp"

int main() {
    std::cout << valley::max_speed() << " " << north::max_speed() << "\n";
    return 0;
}
