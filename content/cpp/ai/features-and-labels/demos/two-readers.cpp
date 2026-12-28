#include <iostream>
#include <string>
#include <vector>

int main() {
    const std::vector<std::string> reader_a{"fine", "fine", "worn", "worn", "cracked", "fine", "worn", "cracked"};
    const std::vector<std::string> reader_b{"fine", "worn", "worn", "worn", "cracked", "fine", "fine", "cracked"};
    int same = 0;
    for (std::size_t i = 0; i < reader_a.size(); ++i) {
        if (reader_a[i] == reader_b[i]) {
            ++same;
        }
    }
    std::cout << "the readers agree on " << same << " of " << reader_a.size() << "\n";
    return 0;
}
