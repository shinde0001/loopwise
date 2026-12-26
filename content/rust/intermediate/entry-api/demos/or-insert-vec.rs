use std::collections::HashMap;

fn main() {
    let trips = vec![("Ash Bay", "Lena"), ("Old Mill", "Omar"), ("Ash Bay", "Yuki")];
    let mut groups: HashMap<&str, Vec<&str>> = HashMap::new();
    for (port, name) in &trips {
        let list = groups.entry(port).or_insert(Vec::new());
        list.push(name);
    }
    println!("{:?} {:?}", groups["Ash Bay"], groups["Old Mill"]);
}
