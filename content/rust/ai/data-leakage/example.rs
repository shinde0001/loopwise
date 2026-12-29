const INPUTS: usize = 25;
const TICKETS: usize = 60;
const RECORDS: usize = 2 * TICKETS;
const TEST_SIZE: usize = 40;
const SHAPES: [&str; 3] = [".###.#...##...##...#.###.", "..#...##....#....#...###.", "#####....#...#...#....#.."];
const DIGITS: [u32; 3] = [0, 1, 7];

struct Random {
    seed: u32,
}

impl Random {
    fn below(&mut self, n: usize) -> usize {
        self.seed = self.seed.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.seed >> 16) & 0x7fff) as usize % n
    }
}

#[derive(Clone)]
struct Scan {
    ticket: usize,
    label: u32,
    x: [i32; INPUTS],
}

fn make_scans(random: &mut Random) -> Vec<Scan> {
    let mut all = Vec::new();
    for t in 0..TICKETS {
        let shape = SHAPES[t % 3].as_bytes();
        let mut first = Scan { ticket: t, label: DIGITS[t % 3], x: [0; INPUTS] };
        for i in 0..INPUTS {
            first.x[i] = (shape[i] == b'#') as i32;
            if random.below(100) < 30 {
                first.x[i] = 1 - first.x[i];
            }
        }
        let mut second = first.clone();
        let spot = random.below(INPUTS);
        second.x[spot] = 1 - first.x[spot];
        all.push(first);
        all.push(second);
    }
    all
}

fn nearest_label(all: &[Scan], is_test: &[bool], x: &[i32; INPUTS]) -> u32 {
    let mut smallest = INPUTS + 1;
    let mut answer = 0;
    for (r, scan) in all.iter().enumerate() {
        let difference = (0..INPUTS).filter(|&i| scan.x[i] != x[i]).count();
        if !is_test[r] && difference < smallest {
            smallest = difference;
            answer = scan.label;
        }
    }
    answer
}

fn count_right(all: &[Scan], is_test: &[bool]) -> usize {
    let mut right = 0;
    for (r, scan) in all.iter().enumerate() {
        if is_test[r] && nearest_label(all, is_test, &scan.x) == scan.label {
            right += 1;
        }
    }
    right
}

fn main() {
    let mut random = Random { seed: 1 };
    let all = make_scans(&mut random);

    let mut order: Vec<usize> = (0..RECORDS).collect();
    for r in (1..RECORDS).rev() {
        let j = random.below(r + 1);
        order.swap(r, j);
    }
    let mut mixed = vec![false; RECORDS];
    for &r in &order[..TEST_SIZE] {
        mixed[r] = true;
    }
    let by_ticket: Vec<bool> = all.iter().map(|s| s.ticket >= TICKETS - TEST_SIZE / 2).collect();

    println!("records shuffled:      {} of {} right", count_right(&all, &mixed), TEST_SIZE);
    println!("tickets kept together: {} of {} right", count_right(&all, &by_ticket), TEST_SIZE);
}
