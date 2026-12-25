#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Station {
    std::string name;
    int wind = 0;
};

int main() {
    std::vector<Station> stations;
    Station s;
    while (std::cin >> s.name >> s.wind) {
        stations.push_back(s);
    }
    std::sort(stations.begin(), stations.end(), [](const Station& a, const Station& b) {
        if (a.wind != b.wind) {
            return a.wind > b.wind;
        }
        return a.name < b.name;
    });
    for (const Station& x : stations) {
        std::cout << x.name << " " << x.wind << "\n";
    }
    return 0;
}
