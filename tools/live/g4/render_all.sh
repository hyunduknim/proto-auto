mkdir -p out
r(){ python3 scene.py "$@" > out/log_$1_$5$FLIP.txt 2>&1; }
SMPC=72
for s in "nba 792" "soccer 828" "nhl 720"; do set -- $s; r $1 1488 $2 $SMPC close; r $1 1488 $2 40 front; done
r vol 1488 864 $SMPC close; echo close done > out/st
for s in nba soccer nhl vol; do r $s 1860 1200 96 wide; done; echo wide done >> out/st
export FLIP=1; for s in "nba 792" "soccer 828" "nhl 720" "vol 864"; do set -- $s; r $1 1488 $2 $SMPC close; done; echo all done >> out/st
