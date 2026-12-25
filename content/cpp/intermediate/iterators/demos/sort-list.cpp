#include <algorithm>
#include <list>

int main() {
    std::list<int> line = {103, 101, 102};
    std::sort(line.begin(), line.end());
    return 0;
}
