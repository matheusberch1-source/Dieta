# mede as idades em paralelo
for g in $1; do node web/mede.js "$g" $2 2>&1 | grep -v GPU > out/m_$g.txt & done; wait
