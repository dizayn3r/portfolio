const post = {
    blocks: [
        { type: "p", text: "Kubernetes has a huge vocabulary, but running a web app needs about five ideas. You describe the state you want, and Kubernetes keeps working until it's true." },

        { type: "h2", text: "The five objects" },
        { type: "table", head: ["Object", "Job"], rows: [
            ["Pod", "One running copy of your app. Temporary by design"],
            ["Deployment", "Keeps the right number of pods running and handles updates"],
            ["Service", "A stable address in front of changing pods"],
            ["ConfigMap and Secret", "Settings and passwords, kept outside the image"],
            ["Ingress", "Routes outside HTTP traffic to services"],
        ] },
        { type: "flow", caption: "Traffic passes through the first three. The Deployment works in the background.", steps: [
            ["Ingress", "example.com"],
            ["Service", "stable address"],
            ["Pods", "three copies"],
            ["Deployment", "replaces failed pods"],
        ] },

        { type: "h2", text: "A Deployment worth copying" },
        { type: "code", lang: "yaml", code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: tasks-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: tasks-api
  strategy:
    rollingUpdate:
      maxUnavailable: 0
      maxSurge: 1
  template:
    metadata:
      labels:
        app: tasks-api
    spec:
      containers:
        - name: api
          image: registry.example.com/tasks-api:1.4.2
          ports:
            - containerPort: 3000
          envFrom:
            - configMapRef:
                name: tasks-api
            - secretRef:
                name: tasks-api
          resources:
            requests:
              cpu: 100m
              memory: 256Mi
            limits:
              memory: 512Mi
          readinessProbe:
            httpGet:
              path: /ready
              port: 3000
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /live
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: tasks-api
spec:
  selector:
    app: tasks-api
  ports:
    - port: 80
      targetPort: 3000` },

        { type: "h2", text: "Two probes, two meanings" },
        { type: "ul", items: [
            ["Readiness", "\"send me traffic\". If it fails, the pod stays but receives no requests. It may check the database."],
            ["Liveness", "\"restart me if this fails\". It should check only the process itself. If it checks the database, a short database problem restarts every pod at once."],
        ] },

        { type: "h2", text: "Requests and limits" },
        { type: "p", text: "The scheduler uses requests to find a machine with room. A container that goes over its memory limit is killed. Base both on real measurements, not guesses." },

        { type: "h2", text: "When something is wrong" },
        { type: "code", lang: "bash", code: `kubectl get pods                         # what state is it in?
kubectl describe pod POD_NAME            # events at the bottom explain most problems
kubectl logs POD_NAME --previous         # output from before the crash
kubectl rollout undo deployment/tasks-api  # back to the last version` },
        { type: "table", head: ["Status", "Likely cause"], rows: [
            ["ImagePullBackOff", "Wrong image name or no registry access"],
            ["CrashLoopBackOff", "The app exits. Read the logs from the previous run"],
            ["Pending", "No machine has enough free CPU or memory"],
            ["OOMKilled", "Over the memory limit"],
        ] },

        { type: "h2", text: "Secrets are not encrypted by default" },
        { type: "p", text: "A Secret is only base64-encoded, which anyone can decode. Limit who can read secrets, turn on encryption at rest, and never commit them to Git as they are." },

        { type: "h2", text: "Do you need it?" },
        { type: "p", text: "For one or two services, a managed container platform or Docker Swarm is cheaper to run. Kubernetes pays off with many services, changing load and people who can look after it." },
    ],
};

export default post;
